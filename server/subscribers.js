const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const ONE_MINUTE = 60 * 1000;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;

// Keeps the database queries in one place, separate from the website routes.
class Subscribers {
  constructor(directory, key) {
    if (!Buffer.isBuffer(key) || key.length !== 32) {
      throw new Error('INVALID_ENCRYPTION_KEY');
    }

    this.key = key;
    fs.mkdirSync(directory, { recursive: true, mode: 0o700 });

    const databaseFile = path.join(directory, 'subscriptions.sqlite');
    this.db = new DatabaseSync(databaseFile);
    this.createTables();
    fs.chmodSync(databaseFile, 0o600);
    this.checkEncryptionKey();
  }

  createTables() {
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA busy_timeout = 5000;

      CREATE TABLE IF NOT EXISTS subscribers (
        id TEXT PRIMARY KEY,
        address_hash TEXT UNIQUE NOT NULL,
        encrypted TEXT,
        country TEXT NOT NULL,
        status TEXT NOT NULL,
        requested TEXT NOT NULL,
        confirmed TEXT,
        confirm_hash TEXT,
        expires TEXT
      );

      CREATE TABLE IF NOT EXISTS deliveries (
        subscriber TEXT NOT NULL,
        period TEXT NOT NULL,
        status TEXT NOT NULL,
        updated TEXT NOT NULL,
        PRIMARY KEY (subscriber, period)
      );

      CREATE TABLE IF NOT EXISTS editions (
        period TEXT PRIMARY KEY,
        content TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS throttles (
        id TEXT PRIMARY KEY,
        at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS settings (
        id TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `);
  }

  checkEncryptionKey() {
    const keyCheck = this.digest('key-check');
    const savedCheck = this.db
      .prepare('SELECT value FROM settings WHERE id = ?')
      .get('key-check');

    // A replacement key would make the existing email addresses unreadable.
    if (savedCheck && savedCheck.value !== keyCheck) {
      this.db.close();
      throw new Error('ENCRYPTION_KEY_CHANGED');
    }

    this.db
      .prepare('INSERT OR IGNORE INTO settings VALUES (?, ?)')
      .run('key-check', keyCheck);
  }

  digest(value) {
    return crypto.createHmac('sha256', this.key).update(value).digest('hex');
  }

  encrypt(email) {
    // Each record gets a new random value, even if the address is the same.
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv('aes-256-gcm', this.key, iv);
    const encryptedEmail = Buffer.concat([
      cipher.update(email, 'utf8'),
      cipher.final()
    ]);

    return JSON.stringify({
      iv: iv.toString('hex'),
      tag: cipher.getAuthTag().toString('hex'),
      body: encryptedEmail.toString('hex')
    });
  }

  decrypt(value) {
    const record = JSON.parse(value);
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      this.key,
      Buffer.from(record.iv, 'hex')
    );
    decipher.setAuthTag(Buffer.from(record.tag, 'hex'));

    return Buffer.concat([
      decipher.update(Buffer.from(record.body, 'hex')),
      decipher.final()
    ]).toString('utf8');
  }

  throttle(ip, now = Date.now()) {
    this.db.prepare('DELETE FROM throttles WHERE at < ?').run(now - ONE_DAY);
    const ipHash = this.digest('ip:' + ip);
    const result = this.db
      .prepare(
        `
      INSERT INTO throttles VALUES (?, ?)
      ON CONFLICT(id) DO UPDATE SET at = excluded.at
      WHERE throttles.at < ?
    `
      )
      .run(ipHash, now, now - ONE_MINUTE);

    return result.changes === 1;
  }

  request(email, country, now = new Date()) {
    // The transaction prevents two simultaneous requests creating two records.
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const addressHash = this.digest('email:' + email.toLowerCase());
      const existing = this.db
        .prepare('SELECT * FROM subscribers WHERE address_hash = ?')
        .get(addressHash);

      if (existing) {
        const alreadySubscribed = existing.status === 'active';
        const recentlyRequested =
          Date.parse(existing.requested) > now.getTime() - ONE_HOUR;
        if (alreadySubscribed || recentlyRequested) {
          this.db.exec('COMMIT');
          return null;
        }
        this.db
          .prepare('DELETE FROM subscribers WHERE id = ?')
          .run(existing.id);
      }

      const id = crypto.randomUUID();
      const token = crypto.randomBytes(32).toString('hex');
      const expires = new Date(now.getTime() + ONE_DAY).toISOString();

      this.db
        .prepare(
          `
        INSERT INTO subscribers (
          id, address_hash, encrypted, country, status,
          requested, confirmed, confirm_hash, expires
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `
        )
        .run(
          id,
          addressHash,
          this.encrypt(email),
          country,
          'pending',
          now.toISOString(),
          null,
          this.digest(token),
          expires
        );

      this.db.exec('COMMIT');
      return { id, token };
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }

  confirm(token, now = new Date()) {
    const result = this.db
      .prepare(
        `
      UPDATE subscribers
      SET status = 'active', confirmed = ?, confirm_hash = NULL, expires = NULL
      WHERE status = 'pending' AND confirm_hash = ? AND expires >= ?
    `
      )
      .run(now.toISOString(), this.digest(token), now.toISOString());

    return result.changes === 1;
  }

  unsubscribeToken(id) {
    return id + '.' + this.digest('unsubscribe:' + id);
  }

  unsubscribe(token) {
    const [id, signature] = String(token).split('.');
    const expectedSignature = this.digest('unsubscribe:' + id);

    if (!signature || !/^[a-f0-9]{64}$/.test(signature)) {
      return false;
    }
    if (
      !crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(expectedSignature)
      )
    ) {
      return false;
    }

    // Retain the status, but remove the address once it is no longer needed.
    this.db
      .prepare(
        `
      UPDATE subscribers
      SET status = 'unsubscribed', encrypted = NULL, confirm_hash = NULL, expires = NULL
      WHERE id = ?
    `
      )
      .run(id);
    return true;
  }

  active(due) {
    return this.db
      .prepare(
        "SELECT * FROM subscribers WHERE status = 'active' AND confirmed <= ?"
      )
      .all(due);
  }

  hasDeliveryAttempt(id, period) {
    const attempt = this.db
      .prepare('SELECT 1 FROM deliveries WHERE subscriber = ? AND period = ?')
      .get(id, period);
    return Boolean(attempt);
  }

  claim(id, period, now) {
    // The primary key allows only one attempt per person and monthly edition.
    const result = this.db
      .prepare(
        `
      INSERT OR IGNORE INTO deliveries
      SELECT ?, ?, 'attempting', ?
      WHERE EXISTS (SELECT 1 FROM subscribers WHERE id = ? AND status = 'active')
    `
      )
      .run(id, period, now, id);
    return result.changes === 1;
  }

  finish(id, period, status) {
    this.db
      .prepare(
        `
      UPDATE deliveries SET status = ?, updated = ?
      WHERE subscriber = ? AND period = ?
    `
      )
      .run(status, new Date().toISOString(), id, period);
  }

  getEdition(period) {
    const row = this.db
      .prepare('SELECT content FROM editions WHERE period = ?')
      .get(period);
    return row ? JSON.parse(row.content) : null;
  }

  getPreviousEdition(period) {
    const row = this.db
      .prepare(
        'SELECT content FROM editions WHERE period < ? ORDER BY period DESC LIMIT 1'
      )
      .get(period);
    return row ? JSON.parse(row.content) : null;
  }

  saveEdition(period, edition) {
    this.db
      .prepare('INSERT OR IGNORE INTO editions VALUES (?, ?)')
      .run(period, JSON.stringify(edition));
    return this.getEdition(period);
  }

  statusCounts() {
    return {
      subscriptions: this.db
        .prepare(
          'SELECT status, COUNT(*) AS count FROM subscribers GROUP BY status'
        )
        .all(),
      deliveries: this.db
        .prepare(
          `
        SELECT period, status, COUNT(*) AS count FROM deliveries
        GROUP BY period, status ORDER BY period DESC
      `
        )
        .all()
    };
  }

  cleanup(now = new Date()) {
    this.db
      .prepare(
        "DELETE FROM subscribers WHERE status = 'pending' AND expires < ?"
      )
      .run(now.toISOString());
  }

  close() {
    this.db.close();
  }
}

module.exports = { Subscribers };
