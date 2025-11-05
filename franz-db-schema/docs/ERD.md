# Entity-Relationship Diagram (ERD)

## Overview
This document provides a visual representation of the entity-relationship model for the Franz project. It outlines the main entities, their attributes, and the relationships between them.

## Entities

### Nutzer (User)
- **Nutzer-ID** (Primary Key)
- Name
- Adresse
- E-Mail
- Passwort-Hash
- Kontostand
- Level-ID (Foreign Key)

### Warenkorb (Cart)
- **Warenkorb-ID** (Primary Key)
- Nutzer-ID (Foreign Key)
- Produkt-ID (Foreign Key)
- Menge

### Produkt (Product)
- **Produkt-ID** (Primary Key)
- Verkäufer (Nutzer-ID) (Foreign Key)
- Originalpreis
- Verfügbarkeitsmenge
- Zustand
- Kategorie-ID (Foreign Key)
- Bilder

### Historie/Bestellung (Order)
- **Bestell-ID** (Primary Key)
- Käufer-ID (Foreign Key)
- Datum
- Rechnungsnummer
- Versandadresse
- Bestellstatus

## Relationships
- **Nutzer** to **Warenkorb**: One-to-Many (A user can have multiple carts)
- **Nutzer** to **Produkt**: One-to-Many (A user can sell multiple products)
- **Warenkorb** to **Produkt**: Many-to-One (A cart can contain multiple products)
- **Nutzer** to **Historie/Bestellung**: One-to-Many (A user can have multiple orders)
- **Historie/Bestellung** to **Produkt**: Many-to-Many (An order can contain multiple products, and a product can be in multiple orders)

## Diagram
[Insert ERD diagram here]

## Conclusion
This ERD serves as a foundational reference for understanding the database structure and relationships within the Franz project. It is essential for developers and stakeholders to ensure clarity in the design and implementation of the database schema.