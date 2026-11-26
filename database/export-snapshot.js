const mysql = require('mysql2/promise');
const fs = require('fs');

(async () => {
  const db = await mysql.createConnection({ host: '127.0.0.1', user: 'root', password: '', database: 'climatedata' });
  const out = { exportedAt: new Date().toISOString() };
  for (const tb of ['country', 'climate', 'emission', 'energy', 'population', 'temperature']) {
    [out[tb]] = await db.query('SELECT * FROM ' + tb + (tb === 'country' ? '' : ' ORDER BY iso_code, recorded_year'));
  }
  fs.writeFileSync(__dirname + '/../js/climate-data.js', 'window.CLIMATE_DATA = ' + JSON.stringify(out) + ';\n');
  console.log('written');
  await db.end();
})();