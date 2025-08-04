# 📦 GraphQL Rick and Morty API (Express + TypeScript)

This project is a full-stack GraphQL API built with Express.js and TypeScript that loads and serves Rick and Morty data from a local PostgreSQL database. It includes scripts to set up the database schema, import data from the public Rick and Morty API, and exposes a modular, extendable GraphQL API.

---

## 🚀 Features

- 🧠 Type-safe Express.js GraphQL server
- 🗃️ PostgreSQL schema with characters, episodes, locations, users, comments, ratings, watchlists, and favorites
- ⚡ GraphQL schema-first modular design
- 🌐 Import data from the [Rick and Morty API](https://rickandmortyapi.com/)
- 💬 Comment, rate, and favorite content
- 📝 TypeScript-first development experience
- 🔧 Production-ready environment setup and database initialization
- 🐳 Optional Docker support

---

## 🧰 Tech Stack

| Layer     | Technology          |
| --------- | ------------------- |
| Server    | Express.js          |
| Language  | TypeScript          |
| DB        | PostgreSQL          |
| API       | GraphQL             |
| Querying  | express-graphql     |
| ORM       | Manual SQL via `pg` |
| Scripts   | `ts-node`           |
| Dev Tools | `nodemon`, `.env`   |

---

## 📁 Project Structure

```
.
├── src/
│   ├── database/
│   │   └── initDB.ts
│   ├── graphql/
│   │   ├── schema/
│   │   ├── resolvers/
│   │   └── index.ts
│   ├── scripts/
│   │   └── importRickAndMortyData.ts
│   └── index.ts
├── sql/
├── .env
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/graphql-test.git
cd graphql-test
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file at the root:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_pg_user
DB_PASSWORD=your_pg_password
DB_NAME=graphql_test
```

---

## 🏗️ Database Setup

### Option A: Run manually

```bash
npm run init-db
```

### Option B: With Docker

Add a `docker-compose.yml`:

```yaml
version: "3"
services:
  db:
    image: postgres
    environment:
      POSTGRES_DB: graphql_test
      POSTGRES_USER: your_pg_user
      POSTGRES_PASSWORD: your_pg_password
    ports:
      - "5432:5432"
```

Then run:

```bash
docker-compose up -d
```

---

## 📥 Import Rick and Morty Data

```bash
npm run import-rickmorty
```

---

## 🧪 Run the Dev Server

```bash
npm run dev
```

Server: [http://localhost:4000/graphql](http://localhost:4000/graphql)

> Use the built-in **GraphiQL UI**.

---

## 💡 Sample GraphQL Queries

```graphql
query {
  characters {
    id
    name
    species
    status
    image
  }
}

query {
  locations {
    id
    name
    dimension
  }
}

query {
  episodes {
    id
    name
    air_date
    episode_code
  }
}

mutation {
  addFavorite(userId: "uuid", entityId: "uuid", entityType: "character") {
    id
  }
}
```

---

## 📜 Available Scripts

| Script                     | Description                           |
| -------------------------- | ------------------------------------- |
| `npm run dev`              | Start dev server using `nodemon`      |
| `npm run init-db`          | Create database tables from SQL files |
| `npm run import-rickmorty` | Import Rick and Morty data into DB    |

---

## 🔒 Environment Variables

| Key           | Required | Description                        |
| ------------- | -------- | ---------------------------------- |
| `DB_HOST`     | ✅       | PostgreSQL host (e.g. `localhost`) |
| `DB_PORT`     | ✅       | PostgreSQL port (default: 5432)    |
| `DB_USER`     | ✅       | PostgreSQL username                |
| `DB_PASSWORD` | ✅       | PostgreSQL password                |
| `DB_NAME`     | ✅       | PostgreSQL database name           |

---

## 🐳 Docker Notes (Optional)

`.dockerignore`:

```
node_modules
.env
```

`Dockerfile`:

```Dockerfile
FROM node:20
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "run", "dev"]
```

---

## 📌 Future Roadmap

- [ ] Add user authentication (JWT)
- [ ] Add pagination to queries
- [ ] Add unit tests (Jest / Vitest)
- [ ] Add CI/CD pipeline (GitHub Actions)
- [ ] Add Docker support for app
- [ ] Create a hosted demo (e.g. Railway, Render)

---

## 📄 License

This project is licensed under the ISC License.

---

## 🧠 Acknowledgments

- [Rick and Morty API](https://rickandmortyapi.com/)
- [GraphQL](https://graphql.org/)
- [PostgreSQL](https://www.postgresql.org/)
