FROM postgres:latest

ENV POSTGRES_DB=franz_db
ENV POSTGRES_USER=franz_user
ENV POSTGRES_PASSWORD=franz_password

COPY ./schema/tables.sql /docker-entrypoint-initdb.d/tables.sql
COPY ./schema/relationships.sql /docker-entrypoint-initdb.d/relationships.sql
COPY ./schema/seeds.sql /docker-entrypoint-initdb.d/seeds.sql

EXPOSE 5432