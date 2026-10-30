# Group-Project

This repository contains a climate change web application.

## Loading climate data

The site reads its static data snapshot from `js/climate-data.js`. Country details, search suggestions, the map, and rankings use this snapshot; the pages do not need a running MySQL server.

To refresh the snapshot from the cleaned CSV data:

1. Start the local MySQL server. On a first-time setup only, run `npm run setup` to create the schema. **This command drops existing tables.**
2. Run `npm run load` to import the CSVs in `database/clean/`.
3. Run `npm run export` to regenerate `js/climate-data.js`.
4. Serve the repository with a local web server and open the HTML pages in `HTML/`.

The country page shows each metric's latest available year. Climate scores are derived from countries' CO₂ emissions per person for each year; higher scores indicate lower per-person emissions.
