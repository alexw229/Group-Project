const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { parse } = require('csv-parse');
const { Readable, Transform } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const cheerio = require('cheerio');

const root = path.resolve(__dirname, '..');
const ONE_HOUR = 60 * 60 * 1000;
const MAX_DOWNLOAD_BYTES = 150 * 1024 * 1024;
const SOURCES = {
  co2: 'https://owid-public.owid.io/data/co2/owid-co2-data.csv',
  energy:
    'https://catalog.ourworldindata.org/energy/owid_energy/owid_energy.csv',
  news: 'https://content.guardianapis.com/search'
};

function readNumber(value) {
  if (value === '' || value == null) return null;
  const result = Number(value);
  return Number.isFinite(result) ? result : null;
}

function periodFor(now = new Date()) {
  const londonDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23'
  });
  const dateParts = {};
  for (const part of londonDate.formatToParts(now)) {
    dateParts[part.type] = part.value;
  }

  const year = Number(dateParts.year);
  const month = Number(dateParts.month);
  const firstDay = new Date(Date.UTC(year, month - 2, 1));
  const lastDay = new Date(Date.UTC(year, month - 1, 0));
  const start = firstDay.toISOString().slice(0, 10);
  const end = lastDay.toISOString().slice(0, 10);

  // Convert 09:00 UK time to UTC, including the summer-time hour difference.
  const nineUtc = new Date(Date.UTC(year, month - 1, 1, 9));
  const londonHour = Number(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      hour: '2-digit',
      hourCycle: 'h23'
    }).format(nineUtc)
  );
  const due = new Date(nineUtc.getTime() - (londonHour - 9) * ONE_HOUR);

  return {
    id: start.slice(0, 7),
    start,
    end,
    due: due.toISOString(),
    ready: now >= due,
    label: firstDay.toLocaleDateString('en-GB', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    })
  };
}

async function csvRows(url, requiredColumns, onRow, fetcher = fetch) {
  const response = await fetcher(url, {
    signal: AbortSignal.timeout(120000),
    redirect: 'error'
  });
  if (!response.ok || !response.body)
    throw new Error('DATA_SOURCE_UNAVAILABLE');

  let downloadedBytes = 0;
  const sizeLimit = new Transform({
    transform(chunk, encoding, callback) {
      downloadedBytes += chunk.length;
      if (downloadedBytes > MAX_DOWNLOAD_BYTES) {
        callback(new Error('DATA_TOO_LARGE'));
      } else {
        callback(null, chunk);
      }
    }
  });
  const parser = parse({
    bom: true,
    columns(headers) {
      const missingColumn = requiredColumns.some(
        (column) => !headers.includes(column)
      );
      if (missingColumn) throw new Error('DATA_SCHEMA_CHANGED');
      return headers;
    },
    skip_empty_lines: true,
    max_record_size: 100000
  });

  // Read rows as they arrive instead of keeping the whole CSV in memory.
  await pipeline(
    Readable.fromWeb(response.body),
    sizeLimit,
    parser,
    async function (rows) {
      for await (const row of rows) onRow(row);
    }
  );
}

async function loadCountryData(now, fetcher) {
  const snapshot = await fs.readFile(
    path.join(root, 'js/climate-data.js'),
    'utf8'
  );
  const savedData = JSON.parse(
    snapshot.slice(snapshot.indexOf('{')).trim().replace(/;$/, '')
  );
  const data = {
    country: savedData.country,
    emission: [],
    energy: [],
    population: [],
    exportedAt: now.toISOString()
  };
  const countryCodes = new Set(
    savedData.country.map((country) => country.iso_code)
  );
  const currentYear = now.getUTCFullYear();

  function isRelevantRow(row) {
    const year = Number(row.year);
    return (
      countryCodes.has(row.iso_code) &&
      year >= currentYear - 15 &&
      year < currentYear
    );
  }

  const emissionColumns = [
    'iso_code',
    'year',
    'co2',
    'co2_per_capita',
    'land_use_change_co2',
    'population'
  ];
  await csvRows(
    SOURCES.co2,
    emissionColumns,
    (row) => {
      if (!isRelevantRow(row)) return;
      const record = {
        iso_code: row.iso_code,
        recorded_year: Number(row.year)
      };

      if (readNumber(row.co2) !== null) {
        data.emission.push({
          ...record,
          co2_total: readNumber(row.co2),
          co2_per_capita: readNumber(row.co2_per_capita),
          land_use_co2: readNumber(row.land_use_change_co2)
        });
      }
      if (readNumber(row.population) !== null) {
        data.population.push({
          ...record,
          population: readNumber(row.population)
        });
      }
    },
    fetcher
  );

  const energyColumns = [
    'iso_code',
    'year',
    'total_energy_twh',
    'renewables_energy_share_pct'
  ];
  await csvRows(
    SOURCES.energy,
    energyColumns,
    (row) => {
      if (!isRelevantRow(row)) return;
      const energySupply = readNumber(row.total_energy_twh);
      const renewableShare = readNumber(row.renewables_energy_share_pct);

      if (
        renewableShare !== null &&
        (renewableShare < 0 || renewableShare > 100)
      ) {
        throw new Error('INVALID_ENERGY_SHARE');
      }
      if (energySupply !== null || renewableShare !== null) {
        data.energy.push({
          iso_code: row.iso_code,
          recorded_year: Number(row.year),
          primary_energy: energySupply,
          renewable_share: renewableShare
        });
      }
    },
    fetcher
  );

  if (!data.emission.length || !data.energy.length)
    throw new Error('EMPTY_COUNTRY_DATA');
  return data;
}

function plainText(value) {
  return cheerio
    .load(String(value || ''))
    .text()
    .replace(/\s+/g, ' ')
    .trim();
}

async function loadNews(period, guardianKey, fetcher) {
  const url = new URL(SOURCES.news);
  const filters = {
    'api-key': guardianKey,
    tag: 'environment/climate-crisis',
    'from-date': period.start,
    'to-date': period.end,
    'order-by': 'newest',
    'page-size': '10',
    'show-fields': 'trailText'
  };
  for (const [name, value] of Object.entries(filters))
    url.searchParams.set(name, value);

  const response = await fetcher(url, {
    signal: AbortSignal.timeout(20000),
    redirect: 'error'
  });
  if (!response.ok) throw new Error('NEWS_SOURCE_UNAVAILABLE');
  const payload = await response.json();
  if (
    payload.response?.status !== 'ok' ||
    !Array.isArray(payload.response.results)
  ) {
    throw new Error('NEWS_SCHEMA_CHANGED');
  }

  const usedArticles = new Set();
  const stories = [];
  for (const article of payload.response.results) {
    const date = String(article.webPublicationDate).slice(0, 10);
    const isInMonth = date >= period.start && date <= period.end;
    const isGuardianLink = /^https:\/\/www\.theguardian\.com\//.test(
      article.webUrl
    );
    if (!isInMonth || !isGuardianLink || usedArticles.has(article.id)) continue;
    usedArticles.add(article.id);

    stories.push({
      title: plainText(article.webTitle).slice(0, 180),
      summary: plainText(article.fields?.trailText)
        .split(' ')
        .slice(0, 45)
        .join(' '),
      category: 'Climate news',
      label: `The Guardian | ${article.webPublicationDate.slice(0, 10)}`,
      url: article.webUrl
    });
    if (stories.length === 3) break;
  }
  return stories;
}

async function refreshEdition(
  period,
  { guardianKey, fetcher = fetch, now = new Date() } = {}
) {
  if (!guardianKey) throw new Error('GUARDIAN_API_KEY_REQUIRED');

  // These downloads belong to the newsletter. The website's files stay untouched.
  const data = await loadCountryData(now, fetcher);
  const stories = await loadNews(period, guardianKey, fetcher);
  const signature = crypto
    .createHash('sha256')
    .update(JSON.stringify([data.emission, data.energy, data.population]))
    .digest('hex');

  return {
    period,
    data,
    stories,
    signature,
    fetchedAt: now.toISOString(),
    sources: SOURCES
  };
}

module.exports = { periodFor, refreshEdition, csvRows, SOURCES };
