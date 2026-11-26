CREATE DATABASE IF NOT EXISTS climatedata;

CREATE TABLE IF NOT EXISTS country (
  iso_code  VARCHAR(3) PRIMARY KEY,
  iso2      VARCHAR(2),
  name      VARCHAR(100) NOT NULL,
  capital   VARCHAR(100),
  region    VARCHAR(100),
  latitude  FLOAT,
  longitude FLOAT
);

CREATE TABLE IF NOT EXISTS climate (
  id INTEGER NOT NULL AUTO_INCREMENT PRIMARY KEY,
  iso_code VARCHAR(3) NOT NULL,
  recorded_year INTEGER NOT NULL,
  score FLOAT,
  rating VARCHAR(50),
  colour VARCHAR(50),
  UNIQUE KEY uq_climate (iso_code, recorded_year),
  CONSTRAINT fk_country_climate FOREIGN KEY (iso_code) REFERENCES country(iso_code)
);

CREATE TABLE IF NOT EXISTS emission (
  id INTEGER NOT NULL AUTO_INCREMENT PRIMARY KEY,
  iso_code VARCHAR(3) NOT NULL,
  recorded_year INTEGER NOT NULL,
  co2_total DOUBLE,
  co2_per_capita DOUBLE,
  land_use_co2 DOUBLE,
  UNIQUE KEY uq_emission (iso_code, recorded_year),
  CONSTRAINT fk_country_emission FOREIGN KEY (iso_code) REFERENCES country(iso_code)
);

CREATE TABLE IF NOT EXISTS energy (
  id INTEGER NOT NULL AUTO_INCREMENT PRIMARY KEY,
  iso_code VARCHAR(3) NOT NULL,
  recorded_year INTEGER NOT NULL,
  primary_energy DOUBLE,
  renewable_share FLOAT,
  UNIQUE KEY uq_energy (iso_code, recorded_year),
  CONSTRAINT fk_country_energy FOREIGN KEY (iso_code) REFERENCES country(iso_code)
);

CREATE TABLE IF NOT EXISTS population (
  id INTEGER NOT NULL AUTO_INCREMENT PRIMARY KEY,
  iso_code VARCHAR(3) NOT NULL,
  recorded_year INTEGER NOT NULL,
  population BIGINT,
  UNIQUE KEY uq_population (iso_code, recorded_year),
  CONSTRAINT fk_country_population FOREIGN KEY (iso_code) REFERENCES country(iso_code)
);

CREATE TABLE IF NOT EXISTS temperature (
  id INTEGER NOT NULL AUTO_INCREMENT PRIMARY KEY,
  iso_code VARCHAR(3) NOT NULL,
  recorded_year INTEGER NOT NULL,
  temperature_anomaly FLOAT,
  UNIQUE KEY uq_temperature (iso_code, recorded_year),
  CONSTRAINT fk_country_temperature FOREIGN KEY (iso_code) REFERENCES country(iso_code)
);