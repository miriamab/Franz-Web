CREATE TABLE Nutzer (
    nutzer_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    adresse VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    passwort_hash VARCHAR(255) NOT NULL,
    kontostand DECIMAL(10, 2) DEFAULT 0.00,
    level_id INT
);

CREATE TABLE Warenkorb (
    warenkorb_id SERIAL PRIMARY KEY,
    nutzer_id INT REFERENCES Nutzer(nutzer_id) ON DELETE CASCADE,
    produkt_id INT,
    menge INT NOT NULL,
    UNIQUE(nutzer_id, produkt_id)
);

CREATE TABLE Produkt (
    produkt_id SERIAL PRIMARY KEY,
    verkaeufer_id INT REFERENCES Nutzer(nutzer_id) ON DELETE SET NULL,
    originalpreis DECIMAL(10, 2) NOT NULL,
    verfuegbarkeitsmenge INT NOT NULL,
    zustand VARCHAR(50),
    kategorie_id INT,
    bilder TEXT[]
);

CREATE TABLE Bestellung (
    bestell_id SERIAL PRIMARY KEY,
    kaeufer_id INT REFERENCES Nutzer(nutzer_id) ON DELETE SET NULL,
    datum TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    rechnungsnummer VARCHAR(255) UNIQUE NOT NULL,
    versandadresse VARCHAR(255),
    bestellstatus VARCHAR(50)
);