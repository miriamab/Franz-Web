# Franz Database Schema

## Overview
The Franz Database Schema project is designed to provide a structured and efficient database solution for managing user accounts, products, orders, and shopping carts. This project includes SQL scripts for creating tables, defining relationships, and seeding initial data, as well as migration files for managing database changes.

## Project Structure
- **schema/**: Contains SQL files for table creation, relationships, and seeding data.
  - `tables.sql`: SQL statements to create the database tables.
  - `relationships.sql`: SQL statements to define foreign key relationships.
  - `seeds.sql`: SQL statements to populate the database with initial data.

- **migrations/**: Contains migration files for managing database schema changes.
  - `001_create_tables.sql`: Migration to create necessary tables.
  - `002_add_constraints_indexes.sql`: Migration to add constraints and indexes.

- **orm/**: Contains ORM definitions for the database.
  - **prisma/**: Prisma schema definition.
    - `schema.prisma`: Defines the Prisma schema mapping.
  - **typeorm/**: TypeORM entity definitions.
    - **entities/**: Contains entity classes for the database tables.
      - `Account.ts`: Represents the Nutzer table.
      - `Cart.ts`: Represents the Warenkorb table.
      - `Product.ts`: Represents the Produkt table.
      - `Order.ts`: Represents the Historie/Bestellung table.
      - `User.ts`: Represents the Nutzer table.

- **docs/**: Contains documentation files.
  - `ERD.md`: Entity-relationship diagram documentation.

- **tests/**: Contains test files for the project.
  - `migrations.test.ts`: Tests for migration scripts.

- **docker/**: Contains Docker configuration for the PostgreSQL database.
  - **postgres/**: Dockerfile for building the PostgreSQL image.
    - `Dockerfile`: Instructions to build the PostgreSQL Docker image.

- **.env.example**: Example environment variables for database connection details.

- **package.json**: Configuration file for npm, listing dependencies and scripts.

## Setup Instructions
1. Clone the repository to your local machine.
2. Navigate to the project directory.
3. Install the necessary dependencies using npm:
   ```
   npm install
   ```
4. Set up your environment variables by copying `.env.example` to `.env` and filling in the required details.
5. Run the migrations to set up the database schema:
   ```
   npm run migrate
   ```
6. Seed the database with initial data:
   ```
   npm run seed
   ```

## Usage Guidelines
- Use the provided SQL scripts to manage the database schema and relationships.
- Utilize the ORM definitions to interact with the database in your application.
- Refer to the ERD documentation for a visual representation of the database structure.
- Run tests to ensure the integrity of the migration scripts.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.