# Medium Clone (NestJS)

Backend API for the Medium Clone application, built with [NestJS](https://nestjs.com/).

## Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (latest LTS recommended)
- [PostgreSQL](https://www.postgresql.org/)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

## Database Configuration

The project uses TypeORM with PostgreSQL.
Currently, the database configuration is **hardcoded** in `src/ormconfig.ts`.

**Default Credentials:**
- **Host:** `localhost`
- **Port:** `5432`
- **Username:** `mediumclone`
- **Password:** `redaSS1111!!`
- **Database:** `mediumclone`

> [!IMPORTANT]
> Please make sure your local PostgreSQL instance matches these credentials, or update `src/ormconfig.ts` to match your local setup.

### Setup Database

1. **Enter Database** - `sudo -u postgres psql`
2. **Connect to Database** - `\c mediumclone;` |
3. **Drop Schema** (Delete all tables):
  ```bash
  npm run db:drop
  ```
4. **Run Migrations** to set up the schema:
   ```bash
   npm run db:migrate
   ```
5. **Seed the database** (optional):
   ```bash
   npm run db:seed
   ```

### Development Mode
Starts the application in watch mode (server auto-restarts on file changes):
```bash
npm run start
```

## Commands Reference

### PostgreSQL

| Description | Command |
|-------------|---------|
| **Enter Database** | `sudo -u postgres psql` |
| **List Databases** | `\l` |
| **Create Database** | `create database <mediumcloneDatabase>;` |
| **List Users** | `\du` |
| **Create User** | `create user <mediumcloneUser> with encrypted password '<123password>';` |
| **Grant Privileges** | `grant all privileges on database <mediumcloneDatabase> to <mediumcloneUser>;` |
| **Connect to Database** | `\c <mediumcloneDatabase>;` |
| **List Tables** | `\dt` |
| **Describe Table** | `\d <articles>;` |
| **Insert Record** | `INSERT INTO <tags> (<name>) VALUES ('<dragons>');` |
| **Select All** | `SELECT * from <tags>;` |
| **Expanded View** | `/x` |
| **Search (LIKE)** | `SELECT * from <articles> where "<tagList>" LIKE '%<dragons>%';` |
| **Search (Exact)** | `SELECT * from <articles> where "<tagList>" LIKE '<dragons>';` |

### TypeORM

**Configuration & Helpers**
- **CLI Helper Script**: `"typeorm": "ts-node -r tsconfig-paths/register ./node_modules/typeorm/cli.js -d src/ormdatasource.ts"`
- **DataSource**: `src/ormdatasource.ts` exports `new DataSource(ormconfig)`.
- **Config**: `src/ormconfig.ts` contains DB connection details (host, port, username, password, database).

**Scripts**
*Commands to run from the terminal:*

- **Drop Schema** (Delete all tables):
  ```bash
  npm run db:drop
  ```
  *(Runs `npm run typeorm schema:drop`)*

- **Create Migration**:
  ```bash
  npm run db:create src/migrations/<MigrationName>
  ```
  *(Runs `npm run typeorm migration:generate`)*

- **Run Migrations**:
  ```bash
  npm run db:migrate
  ```
  *(Runs `npm run typeorm migration:run`)*

The API will be available at `http://localhost:3000` (default NestJS port).
