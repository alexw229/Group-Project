// Denver Hepburn – PDF newsletter generation and climate data summaries.
const fs = require('node:fs/promises');
const { existsSync } = require('node:fs');
const path = require('node:path');
const cheerio = require('cheerio');
const PDFDocument = require('pdfkit');
const root = path.resolve(__dirname, '..');

function validNumber(value) {
  if (value === null || value === undefined || value === '') return false;
  return Number.isFinite(Number(value));
}

function amount(value) {
  if (!validNumber(value)) return 'Not available';

  const number = Number(value);
  // Small values need more decimal places so they do not appear to be zero.
  const decimalPlaces = number !== 0 && Math.abs(number) < 1 ? 6 : 2;
  return number.toLocaleString('en-GB', {
    maximumFractionDigits: decimalPlaces
  });
}

function changeSummary(rows, key, label, percentagePoints = false) {
  const availableRows = rows.filter((row) => validNumber(row[key]));
  if (availableRows.length < 2) {
    return `${label}: at least two recorded years are needed to describe a change.`;
  }

  const first = availableRows[0];
  const last = availableRows[availableRows.length - 1];
  const start = Number(first[key]);
  const end = Number(last[key]);
  const difference = end - start;
  if (difference === 0) {
    return `${label} was unchanged between ${first.recorded_year} and ${last.recorded_year}.`;
  }

  const direction = difference > 0 ? 'increased' : 'decreased';
  let change;
  if (percentagePoints) {
    change = `${amount(Math.abs(difference))} percentage points`;
  } else if (start === 0) {
    change = `${amount(Math.abs(difference))} in the chart's units (a percentage change cannot be calculated from zero)`;
  } else {
    const percentageChange = Math.abs((difference / Math.abs(start)) * 100);
    change = `${amount(percentageChange)}%`;
  }

  return `${label} ${direction} by ${change} between ${first.recorded_year} and ${last.recorded_year}, from ${amount(start)} to ${amount(end)}. This compares the two endpoints; it does not mean every intervening year moved in the same direction.`;
}

function sharedYears(countries, table, measurement) {
  let shared = null;
  for (const country of countries) {
    const availableYears = country[table]
      .filter((row) => validNumber(row[measurement]))
      .map((row) => Number(row.recorded_year));

    if (shared === null) {
      shared = availableYears;
    } else {
      shared = shared.filter((year) => availableYears.includes(year));
    }
  }

  return (shared || []).sort((a, b) => a - b).slice(-5);
}

// Denver Hepburn – climate spotlight summaries.
function buildSpotlight(data, research) {
  const countries = [];
  for (const entry of research.countries) {
    const country = data.country.find(
      (country) => String(country.iso2).toLowerCase() === entry.code
    );
    function history(table) {
      return (data[table] || [])
        .filter((row) => country && row.iso_code === country.iso_code)
        .sort((a, b) => Number(a.recorded_year) - Number(b.recorded_year));
    }
    countries.push({
      ...entry,
      name: country?.name || entry.label,
      emissions: history('emission'),
      energy: history('energy')
    });
  }

  // All five countries must use the same years for a fair comparison.
  const years = sharedYears(countries, 'emissions', 'co2_total');
  const energyYear = sharedYears(countries, 'energy', 'renewable_share').at(-1);
  for (const country of countries) {
    const first = country.emissions.find(
      (row) => Number(row.recorded_year) === years[0]
    );
    const last = country.emissions.find(
      (row) => Number(row.recorded_year) === years.at(-1)
    );
    const energy = country.energy.find(
      (row) => Number(row.recorded_year) === energyYear
    );
    const start = first?.co2_total;

    country.change = null;
    if (years.length >= 2 && validNumber(start) && Number(start) !== 0) {
      country.change =
        ((Number(last.co2_total) - Number(start)) / Math.abs(Number(start))) *
        100;
    }
    country.latest = last;
    country.renewable = energy?.renewable_share;
  }

  return { ...research, years, energyYear, countries };
}

// Denver Hepburn – newsletter impact summary, matching getMapImpactCategory in js/data.js.
const impactCategories = {
  bad: { label: 'Bad', colour: '#A80000' },
  'not-good': { label: 'Not Good', colour: '#D9A400' },
  okay: { label: 'Okay', colour: '#2055ED' },
  good: { label: 'Good', colour: '#459900' }
};

function impactCategory(record) {
  if (!record || record.score == null || !Number.isFinite(Number(record.score))) return null;
  if (record.rating === 'Poor') return 'bad';
  if (record.rating === 'Good') return 'good';
  if (record.rating === 'Fair') return Number(record.score) < 50 ? 'not-good' : 'okay';
  return null;
}

function buildImpact(data, country) {
  const records = data.climate || [];
  const years = records.map(row => Number(row.recorded_year)).filter(Number.isFinite);
  const year = years.length ? Math.max(...years) : null;
  const byCountry = new Map(records.filter(row => Number(row.recorded_year) === year)
    .map(row => [row.iso_code, row]));
  const counts = Object.fromEntries(Object.keys(impactCategories).map(key => [key, 0]));
  for (const item of data.country) {
    const category = impactCategory(byCountry.get(item.iso_code));
    if (category) counts[category]++;
  }
  const record = byCountry.get(country.iso_code);
  const category = impactCategory(record);
  const emissions = new Map((data.emission || [])
    .filter(row => Number(row.recorded_year) === year)
    .map(row => [row.iso_code, row.co2_per_capita]));
  // Compare only rated country records with a measurement in the same year.
  const values = data.country.filter(item => impactCategory(byCountry.get(item.iso_code)))
    .map(item => emissions.get(item.iso_code)).filter(validNumber).map(Number)
    .sort((a, b) => a - b);
  const middle = Math.floor(values.length / 2);
  const median = !values.length ? null : values.length % 2
    ? values[middle] : (values[middle - 1] + values[middle]) / 2;
  return { year, category, score: category ? Number(record.score) : null,
    perPerson: emissions.get(country.iso_code), median, comparisonCount: values.length,
    counts, total: data.country.length };
}

// Denver Hepburn – extract climate data for the newsletter.
async function readContent(code) {
  const source = await fs.readFile(
    path.join(root, 'js/climate-data.js'),
    'utf8'
  );
  const data = JSON.parse(source.slice(source.indexOf('{')).trim().replace(/;$/, ''));
  const country = data.country.find((item) =>
    [item.iso2, item.iso_code].some((v) => String(v).toLowerCase() === code)
  );
  if (!country) throw new Error('COUNTRY_NOT_FOUND');
  const history = (table) =>
    (data[table] || [])
      .filter((r) => r.iso_code === country.iso_code)
      .sort((a, b) => Number(a.recorded_year) - Number(b.recorded_year));
  const emissionHistory = history('emission');
  const energyHistory = history('energy');
  const populations = history('population').filter((r) =>
    validNumber(r.population)
  );
  const $ = cheerio.load(
    await fs.readFile(path.join(root, 'HTML/newspage.html'), 'utf8')
  );
  const clean = (text) => text.replace(/\s+/g, ' ').trim();
  const stories = $('#cf-news-list .cf-news-entry')
    .toArray()
    .slice(0, 3)
    .map((element) => ({
      title: clean($(element).find('.cf-entry-title').text()).slice(0, 180),
      summary: clean($(element).find('.cf-news-summary').text()).slice(0, 1200),
      label: clean($(element).find('.cf-story-meta').text()).slice(0, 200),
      category: clean($(element).find('.cf-page-tag').text()).slice(0, 100),
      url: $(element).find('.cf-entry-title').attr('href')
    }));
  const research = JSON.parse(
    await fs.readFile(path.join(__dirname, 'climate-spotlight.json'), 'utf8')
  );
  return {
    country,
    impact: buildImpact(data, country),
    emissionHistory,
    energyHistory,
    spotlight: buildSpotlight(data, research),
    emissions: emissionHistory
      .filter((r) => validNumber(r.co2_total))
      .slice(-5),
    emission: emissionHistory.at(-1),
    energy: energyHistory.at(-1),
    population: populations.at(-1),
    stories,
    exportedAt: data.exportedAt
  };
}

// Denver Hepburn – generate the formatted PDF and charts.
function createPdf(content) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 45,
      bufferPages: true,
      info: { Title: 'ClimaFlo country and climate newsletter', Author: 'ClimaFlo', Subject: 'Climate, emissions and energy country briefing' }
    });
    const regular = path.join(__dirname, 'fonts/DejaVuSans.ttf');
    const bold = path.join(__dirname, 'fonts/DejaVuSans-Bold.ttf');
    doc.registerFont('Regular', existsSync(regular) ? regular : 'Helvetica');
    doc.registerFont('Bold', existsSync(bold) ? bold : 'Helvetica-Bold');
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('error', reject);
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    const navy = '#14294c',
      green = '#315b9e',
      muted = '#526985',
      width = 505;
    let y = 130;
    // Denver Hepburn – PDF page layout and branding.
    function page(section, first = false) {
      if (!first) doc.addPage();
      doc.rect(0, 0, doc.page.width, 100).fill(doc.linearGradient(0, 0, doc.page.width, 100).stop(0, '#102142').stop(1, '#234574'));
      doc.rect(0, 99, doc.page.width, 2).fill('#92b6ed');
      doc.image(path.join(root, 'assets/logos/climaflo-footer.png'), 45, 20, {
        fit: [174, 62]
      });
      doc
        .font('Regular')
        .fontSize(11)
        .fillColor('white')
        .text(section, 310, 42, { width: 240, align: 'right' });
      y = 125;
    }
    function ensure(height) {
      if (y + height > 740) page('CONTINUED');
    }
    function text(value, size = 10, bold = false, color = navy, gap = 8) {
      doc.font(bold ? 'Bold' : 'Regular').fontSize(size);
      const height = doc.heightOfString(value, { width, lineGap: 2 });
      ensure(height);
      doc.font(bold ? 'Bold' : 'Regular').fontSize(size);
      doc.fillColor(color).text(value, 45, y, { width, lineGap: 2 });
      y = doc.y + gap;
    }
    function heading(value) {
      ensure(50);
      text(value, 14, true, navy, 8);
    }
    // Denver Hepburn – PDF climate data tables.
    function table(headers, rows, widths) {
      for (const [index, row] of [headers, ...rows].entries()) {
        doc.font(index === 0 ? 'Bold' : 'Regular').fontSize(9);
        const heights = row.map((v, i) =>
          doc.heightOfString(String(v), { width: widths[i] - 16 })
        );
        const height = Math.max(26, ...heights.map((h) => h + 12));
        ensure(height);
        doc
          .rect(45, y, width, height)
          .fill(index === 0 ? navy : index % 2 ? '#f0f4f8' : '#ffffff');
        let x = 45;
        row.forEach((v, i) => {
          doc
            .fillColor(index === 0 ? 'white' : navy)
            .text(String(v), x + 8, y + 6, { width: widths[i] - 16 });
          x += widths[i];
        });
        y += height;
      }
      y += 10;
    }
    // Denver Hepburn – PDF climate data charts.
    function chart(
      rows,
      key,
      title,
      unit,
      caption = 'Latest five recorded years',
      height = 135,
      highlightYear = null,
      highlightColour = green
    ) {
      ensure(height + 100);
      heading(title);
      text(unit + ' | ' + caption, 9, false, muted);
      rows = rows.slice(-5);
      const available = rows.filter((r) => validNumber(r[key]));
      if (!available.length) {
        text(
          'No measurements are available for this chart. Missing data is not treated as zero.'
        );
        return;
      }
      ensure(height + 48);
      const chartTop = y + 8,
        chartHeight = height,
        left = 110,
        chartWidth = 390;
      doc.roundedRect(45, chartTop - 8, width, chartHeight + 37, 5).fill('#f7f9fc');
      const values = available.map((r) => Number(r[key]));
      let max = Math.max(0, ...values),
        min = Math.min(0, ...values);
      if (max === min) max = min + 1;
      const headroom = (max - min) * .12;
      if (max > 0) max += headroom;
      if (min < 0) min -= headroom;
      const valueToY = (v) =>
        chartTop + chartHeight - ((v - min) / (max - min)) * chartHeight;
      for (let i = 0; i <= 4; i++) {
        const v = min + ((max - min) * i) / 4,
          py = valueToY(v);
        doc
          .strokeColor('#d8e1ee')
          .lineWidth(0.5)
          .moveTo(left, py)
          .lineTo(left + chartWidth, py)
          .stroke();
        doc
          .font('Regular')
          .fontSize(8)
          .fillColor(muted)
          .text(amount(v), 45, py - 4, { width: 55, align: 'right' });
      }
      doc
        .strokeColor(navy)
        .lineWidth(1)
        .moveTo(left, valueToY(0))
        .lineTo(left + chartWidth, valueToY(0))
        .stroke();
      rows.forEach((r, i) => {
        const step = chartWidth / rows.length,
          x = left + i * step;
        if (validNumber(r[key])) {
          const value = Number(r[key]);
          if (value !== 0)
            doc
              .rect(
                x + step * 0.22,
                Math.min(valueToY(0), valueToY(value)),
                step * 0.56,
                Math.abs(valueToY(value) - valueToY(0))
              )
              .fill(Number(r.recorded_year) === highlightYear ? highlightColour : green);
          doc.font('Regular').fontSize(8).fillColor(navy)
            .text(amount(value), x, valueToY(value) + (value < 0 ? 2 : -11),
              { width: step, align: 'center', lineBreak: false });
        } else
          doc
            .font('Regular')
            .fontSize(8)
            .fillColor(muted)
            .text('N/A', x, valueToY(0) - 15, { width: step, align: 'center' });
        doc
          .font('Regular')
          .fontSize(9)
          .fillColor(navy)
          .text(String(r.recorded_year), x, chartTop + chartHeight + 10, {
            width: step,
            align: 'center'
          });
      });
      y = chartTop + chartHeight + 40;
    }
    // Denver Hepburn – compact impact overview and consistent metric cards.
    function impactCard(label, value, detail, x, top, cardWidth, colour = navy) {
      doc.roundedRect(x, top, cardWidth, 66, 6).fill('#f0f4fa');
      doc.rect(x, top, cardWidth, 3).fill(colour);
      doc.font('Regular').fontSize(8.5).fillColor(muted)
        .text(label, x + 10, top + 10, { width: cardWidth - 20 });
      doc.font('Bold').fontSize(17).fillColor(navy)
        .text(value, x + 10, top + 25, { width: cardWidth - 20 });
      doc.font('Regular').fontSize(8).fillColor(muted)
        .text(detail, x + 10, top + 47, { width: cardWidth - 20 });
    }
    const impact = content.impact;
    const rating = impactCategories[impact.category];
    const metric = (r, key, unit) =>
      validNumber(r?.[key])
        ? `${amount(r[key])}${unit ? ' ' + unit : ''}`
        : 'Not available';
    const year = (r) => r?.recorded_year ?? 'Not available';
    page('YOUR COUNTRY BRIEFING', true);
    text(content.country.name, 26, true);
    text(
      'Climate and energy newsletter',
      12,
      false,
      green
    );
    text(
      `Prepared ${new Date().toISOString().slice(0, 10)} | Data snapshot ${String(content.exportedAt).slice(0, 10)}`,
      9,
      false,
      muted
    );
    text(
      `Capital: ${content.country.capital || 'Not available'}   |   Region: ${content.country.region || 'Not available'}`,
      11
    );
    ensure(43);
    doc.roundedRect(45, y, width, 38, 5).fill('#edf3fb');
    doc.rect(45, y, 4, 38).fill(rating?.colour || muted);
    doc.font('Bold').fontSize(11).fillColor(navy)
      .text(`Global emissions impact: ${rating?.label || 'Not available'}`, 57, y + 7, { width: 320 });
    doc.font('Regular').fontSize(9).fillColor(muted)
      .text(impact.score === null ? 'No score for the latest rating year' : `Score ${amount(impact.score)}/100 | ${impact.year}`, 57, y + 21, { width: 320 });
    doc.font('Regular').fontSize(8.5).fillColor(green)
      .text('Full impact analysis follows', 385, y + 14, { width: 153, align: 'right' });
    y += 50;
    heading('Your country at a glance');
    table(
      ['Measure', 'Latest recorded value', 'Year'],
      [
        [
          'Population',
          metric(content.population, 'population', 'people'),
          year(content.population)
        ],
        [
          'Total CO2 emissions',
          metric(content.emission, 'co2_total', 'million tonnes'),
          year(content.emission)
        ],
        [
          'CO2 per person',
          metric(content.emission, 'co2_per_capita', 'tonnes per person'),
          year(content.emission)
        ],
        [
          'Land-use CO2',
          metric(content.emission, 'land_use_co2', 'million tonnes'),
          year(content.emission)
        ],
        [
          'Primary energy',
          metric(content.energy, 'primary_energy', 'TWh'),
          year(content.energy)
        ],
        [
          'Renewable share',
          metric(content.energy, 'renewable_share', '%'),
          year(content.energy)
        ]
      ],
      [175, 250, 80]
    );
    heading('The main changes');
    text(
      changeSummary(
        content.emissionHistory.slice(-5),
        'co2_total',
        'Total CO2 emissions'
      )
    );
    text(
      changeSummary(
        content.energyHistory.slice(-5),
        'renewable_share',
        'Renewable energy share',
        true
      )
    );
    text(
      'These figures come from the data saved in ClimaFlo. Different measures can have different latest years, so check the year column before comparing them. A missing value means unavailable, not zero.',
      9,
      false,
      muted
    );

    // Denver Hepburn – global emissions impact briefing and category distribution.
    page('GLOBAL EMISSIONS IMPACT');
    text('Global emissions impact', 23, true);
    const rated = Object.values(impact.counts).reduce((sum, count) => sum + count, 0);
    text(`${content.country.name} | Latest map rating year: ${impact.year ?? 'Not available'}`, 10, false, muted);
    const cardWidth = (width - 20) / 3;
    impactCard('Impact rating', rating?.label || 'N/A',
      impact.score === null ? 'No recorded score' : `Score: ${amount(impact.score)}/100`, 45, y, cardWidth, rating?.colour || muted);
    impactCard('CO2 per person', validNumber(impact.perPerson) ? amount(impact.perPerson) : 'N/A',
      'Tonnes per person', 45 + cardWidth + 10, y, cardWidth);
    impactCard('Rated-country median', validNumber(impact.median) ? amount(impact.median) : 'N/A',
      'Tonnes per person', 45 + 2 * (cardWidth + 10), y, cardWidth);
    y += 78;
    if (rating && validNumber(impact.perPerson) && validNumber(impact.median)) {
      const difference = Number(impact.perPerson) - impact.median;
      text(difference === 0
        ? `This country's emissions per person equal the median of ${impact.comparisonCount} rated countries with data.`
        : `This country emits ${amount(Math.abs(difference))} tonnes per person ${difference > 0 ? 'more' : 'less'} than the median of ${impact.comparisonCount} rated countries with data.`, 10, true);
    }
    text('The median gives each country equal weight; it is not the global population-weighted average. Higher impact scores are more favourable. The rating measures relative CO2 per person, not overall climate policy.', 9, false, muted);
    heading('How countries compare');
    text(`${rated} of ${impact.total} country records have an impact rating for this year. This includes countries outside the interactive map.`, 9, false, muted);
    for (const [key, item] of Object.entries(impactCategories)) {
      const count = impact.counts[key];
      const share = rated ? count / rated : 0;
      doc.font('Bold').fontSize(10).fillColor(navy).text(item.label, 45, y, { width: 85 });
      doc.roundedRect(135, y, 300, 13, 3).fill('#e3eaf4');
      if (share) doc.rect(135, y, 300 * share, 13).fill(item.colour);
      doc.font('Regular').fontSize(10).fillColor(navy)
        .text(`${count} (${rated ? (share * 100).toFixed(1) : '0'}%)`, 445, y, { width: 105, align: 'right' });
      y += 24;
    }
    text(`${impact.total - rated} country records have no rating for this year. Percentages use rated records only.`, 9, false, muted);
    text('Map ratings: Poor = Bad; Fair below 50 = Not Good; Fair from 50 = Okay; Good = Good. Missing ratings remain unavailable.', 8.5, false, muted);
    chart(content.emissionHistory, 'co2_per_capita', 'CO2 per person over time', 'Tonnes per person', rating ? 'Latest five recorded years | Rating year highlighted' : 'Latest five recorded years', 105, impact.year, rating?.colour || green);

    page('EMISSIONS IN FOCUS');
    text('How emissions have changed', 23, true);
    chart(
      content.emissionHistory,
      'co2_total',
      'Total CO2 emissions',
      'Million tonnes'
    );
    const emissionRows = content.emissionHistory.slice(-5);
    table(
      ['Year', 'Total CO2 (Mt)', 'CO2 per person (t)', 'Land-use CO2 (Mt)'],
      emissionRows.map((r) => [
        r.recorded_year,
        amount(r.co2_total),
        amount(r.co2_per_capita),
        amount(r.land_use_co2)
      ]),
      [65, 140, 155, 145]
    );
    if (!emissionRows.length)
      text('There are no emissions records for this country.');
    heading('Reading the figures');
    text(
      'Total CO2 describes the country-wide amount. CO2 per person gives another way to compare countries with different population sizes. The per-person figures above are taken directly from the saved data, rather than calculated using a population value from a different year.'
    );
    text(
      'Land-use CO2 is shown separately. A negative recorded value represents a net removal in that measure. It should not be interpreted as the country having no emissions overall.'
    );
    text(
      'The chart shows up to five recorded years; they may not be consecutive. Its scale starts at zero unless negative values are present. These figures describe changes, but do not establish what caused them.',
      9,
      false,
      muted
    );

    page('ENERGY IN FOCUS');
    text('Energy use and renewable share', 23, true);
    chart(
      content.energyHistory,
      'renewable_share',
      'Renewable energy share',
      'Per cent (%)'
    );
    const energyRows = content.energyHistory.slice(-5);
    table(
      [
        'Year',
        'Primary energy (TWh)',
        'Renewable share (%)'
      ],
      energyRows.map((r) => [
        r.recorded_year,
        amount(r.primary_energy),
        amount(r.renewable_share)
      ]),
      [65, 235, 205]
    );
    if (!energyRows.length)
      text('There are no energy records for this country.');
    heading('What the changes show');
    text(
      changeSummary(
        energyRows,
        'primary_energy',
        'Primary energy use'
      )
    );
    text(
      changeSummary(
        energyRows,
        'renewable_share',
        'Renewable energy share',
        true
      )
    );
    text(
      'TWh stands for terawatt-hours, a unit of energy. Renewable share is a percentage, so a change from 10% to 15% is an increase of 5 percentage points. A rising share does not by itself prove that total energy use or CO2 emissions fell.',
      9,
      false,
      muted
    );

    page('FROM THE NEWS PAGE');
    text('Climate stories to explore', 23, true);
    text(
      'These stories are taken from the ClimaFlo News page when you request the newsletter. They are selected articles, not a live news feed. Publication details are shown below each story.',
      10,
      false,
      muted
    );
    for (const story of content.stories) {
      ensure(170);
      text(story.category || 'ClimaFlo news', 9, true, green, 5);
      heading(story.title || 'Untitled story');
      text(
        story.summary || 'No summary is available for this entry.',
        10,
        false,
        navy,
        8
      );
      text(story.label || 'Source: ClimaFlo News page', 8.5, false, muted, 5);
      if (/^https?:\/\//i.test(story.url || '')) {
        ensure(20);
        doc.font('Regular').fontSize(9).fillColor(green)
          .text('Read the original article', 45, y, { width, link: story.url, underline: true });
        y = doc.y + 12;
      }
    }
    if (!content.stories.length)
      text('There are no news entries available at the moment.');
    heading('About the data');
    text(
      'Country figures use the same saved snapshot as the website. News text comes from its saved News page. Updates appear in newly generated newsletters after those source files change. This is a university project; check original datasets before using the figures for decisions.',
      9,
      false,
      muted
    );
    if (content.spotlight) {
      const focus = content.spotlight;
      page('GLOBAL CLIMATE SPOTLIGHT');
      text('Five countries to follow', 23, true);
      text(focus.selectionNote, 9, false, muted);
      text(
        `Research reviewed: ${focus.reviewedOn}. These profiles are saved editorial content, not a live popularity feed.`,
        9,
        false,
        muted
      );
      for (const country of focus.countries) {
        ensure(85);
        text(`${country.name} | ${country.angle}`, 11, true, green, 5);
        text(`${country.context} [${country.source}]`, 9.5, false, navy, 12);
      }
      heading('Research sources');
      for (const source of focus.sources) {
        doc.font('Regular').fontSize(8);
        const label = `[${source.id}] ${source.title}`;
        ensure(doc.heightOfString(label, { width }) + 10);
        doc
          .fillColor(green)
          .text(label, 45, y, { width, link: source.url, underline: true });
        y = doc.y + 8;
      }
      text(
        'CCPI assesses performance across several categories. Its first three places are unfilled. EDGAR covers greenhouse gases; the comparison on the next page uses only the CO2 measure stored in ClimaFlo.',
        8.5,
        false,
        muted
      );

      page('COMPARING COUNTRY TRENDS');
      text('How their trends compare', 23, true);
      const period =
        focus.years.length >= 2
          ? `${focus.years[0]} to ${focus.years.at(-1)}`
          : 'Insufficient common years';
      text(
        `Country data snapshot: ${String(content.exportedAt).slice(0, 10)}. Each emissions change uses the same endpoints: ${period}.`,
        9,
        false,
        muted
      );
      chart(
        focus.countries.map((c) => ({
          recorded_year: c.label,
          change: c.change
        })),
        'change',
        'Change in total CO2',
        'Percentage change',
        period,
        95
      );
      const signed = (value) =>
        validNumber(value)
          ? `${Number(value) > 0 ? '+' : ''}${Number(value).toLocaleString('en-GB', { maximumFractionDigits: 2 })}%`
          : 'N/A';
      table(
        [
          'Country',
          `CO2 change\n${period}`,
          `CO2/person (t)\n${focus.years.at(-1) ?? 'N/A'}`,
          `Renewable share\n${focus.energyYear ?? 'N/A'}`
        ],
        focus.countries.map((c) => [
          c.label,
          signed(c.change),
          amount(c.latest?.co2_per_capita),
          validNumber(c.renewable) ? `${amount(c.renewable)}%` : 'N/A'
        ]),
        [95, 145, 130, 135]
      );
      heading('What to look for');
      text(
        'Bars below zero mean recorded CO2 fell between the two endpoints; bars above zero mean it rose. Percentage change shows the direction and relative size of a change, not which country emits the most. The per-person column adds a different perspective.',
        9.5
      );
      text(
        'Renewable share is shown for the latest year available for all five countries, which can differ from the emissions year. It is the energy-share measure saved by ClimaFlo, not an electricity-only share or a policy score.',
        9.5
      );
      text(
        'The starting year can affect the result, especially around the pandemic. These endpoint comparisons do not describe every year or prove policy caused the changes. External research and the website snapshot may cover different measures and periods; their trends may therefore differ.',
        9,
        false,
        muted
      );
    }
    const pages = doc.bufferedPageRange();
    for (let i = 0; i < pages.count; i++) {
      doc.switchToPage(i);
      doc.moveTo(45, 768).lineTo(550, 768).lineWidth(0.5).strokeColor('#d8e1ee').stroke();
      doc
        .font('Regular')
        .fontSize(8)
        .fillColor(muted)
        .text(`ClimaFlo | ClimaFlo@caledonian.ac.uk`, 45, 780, {
          width: 440,
          lineBreak: false
        })
        .text(`${i + 1} / ${pages.count}`, 495, 780, {
          width: 55,
          align: 'right',
          lineBreak: false
        });
    }
    doc.end();
  });
}

module.exports = {
  readContent,
  createPdf,
  changeSummary,
  buildSpotlight,
  buildImpact,
  impactCategory
};
