CREATE TABLE Nutzer (
    nutzer_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    adresse VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    passwort_hash VARCHAR(255) NOT NULL,
    kontostand DECIMAL(10, 2) DEFAULT 0.00,
    level_id INT
);

CREATE TABLE Produkt (
    produkt_id SERIAL PRIMARY KEY,
    verkaeufer_id INT NOT NULL,
    originalpreis DECIMAL(10, 2) NOT NULL,
    verfuegbarkeitsmenge INT NOT NULL,
    zustand VARCHAR(50),
    kategorie_id INT,
    bilder TEXT[],
    FOREIGN KEY (verkaeufer_id) REFERENCES Nutzer(nutzer_id) ON DELETE SET NULL
);

CREATE TABLE Warenkorb (
    warenkorb_id SERIAL PRIMARY KEY,
    nutzer_id INT NOT NULL,
    produkt_id INT NOT NULL,
    menge INT NOT NULL,
    FOREIGN KEY (nutzer_id) REFERENCES Nutzer(nutzer_id) ON DELETE CASCADE,
    FOREIGN KEY (produkt_id) REFERENCES Produkt(produkt_id) ON DELETE CASCADE
);

CREATE TABLE Bestellung (
    bestell_id SERIAL PRIMARY KEY,
    kaeufer_id INT NOT NULL,
    datum TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    rechnungsnummer VARCHAR(255) UNIQUE NOT NULL,
    versandadresse VARCHAR(255),
    bestellstatus VARCHAR(50),
    FOREIGN KEY (kaeufer_id) REFERENCES Nutzer(nutzer_id) ON DELETE CASCADE
);