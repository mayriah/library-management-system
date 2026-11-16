# Library Management System

A production-ready library management backend built with **NestJS**, **Prisma ORM**, and **PostgreSQL**.

---

## Checked Files & Implementation Summary

This project implements all core deliverables and stretch tasks specified for the assignments:

### 1. Data Layer & Schema (Week 1)
- **`api/prisma/schema.prisma`**: Defines `Role` enum (`PATRON`, `LIBRARIAN`), `User` model, `Genre` model, `Book` referencing `Genre` via `genreId` with `@relation`, and stretch `Review` model relation.
- **`api/prisma/seed.ts`**: Seeds 4 distinct genres (`Fantasy`, `Science Fiction`, `Mystery`, `Biography`) and 16 books distributed across them.
- **`api/src/prisma/prisma.service.ts`**: Extends `PrismaClient`, implements `OnModuleInit`, and calls `await this.$connect()`.
- **`api/.env.example`**: Clean placeholder configuration for `DATABASE_URL` and `JWT_SECRET`.

### 2. Catalog CRUD & Secure Authentication (Week 2)
- **`api/src/genres/genres.controller.ts`, `genres.service.ts`, `genres.module.ts`**: Full CRUD (`create`, `findAll`, `findOne`, `update`, `remove`) for Genre. Mutations (`POST`, `PATCH`, `DELETE`) are guarded with `JwtAuthGuard` and `RolesGuard` (`LIBRARIAN`).
- **`api/src/books/dto/create-book.dto.ts` & `update-book.dto.ts`**: Decorated with `class-validator` rules (`@IsString`, `@IsInt`, `@Min(1)`, `@IsOptional`) on every field (`title`, `author`, `isbn`, `description`, `totalCopies`, `genreId`).
- **`api/src/books/books.controller.ts`**: `GET /books` reads `genreId`, `search`, `page`, and `limit` from `@Query()`; `POST`, `PATCH`, and `DELETE` are guarded with `JwtAuthGuard` and `RolesGuard` (`LIBRARIAN`).
- **`api/src/books/books.service.ts`**: `findAll()` dynamically builds a Prisma `where` clause from `genreId` and `search` (case-insensitive on `title` and `author`) and applies `skip` / `take` for pagination.
- **`api/src/auth/auth.controller.ts`, `auth.service.ts`, `auth.module.ts`**: `POST /auth/register` and `POST /auth/login` endpoints. Passwords are securely hashed with `bcrypt` (salt rounds: 10) before saving; tokens are issued with JWT.
- **`api/src/auth/jwt.strategy.ts` & `jwt-auth.guard.ts`**: `JwtStrategy` validates bearer tokens using `JWT_SECRET`; `JwtAuthGuard` extends `AuthGuard('jwt')`.
- **`api/src/auth/roles.decorator.ts` & `roles.guard.ts`**: `@Roles()` decorator and `RolesGuard` checking `req.user.role` against required roles.
- **`api/src/main.ts`**: Configured with `app.useGlobalPipes(new ValidationPipe({ whitelist: true }))` and `app.enableCors()`.
- **`docs/postman_collection.json`**: Complete Postman collection with requests for every endpoint, preconfigured test scripts to capture JWT tokens, and sample request payloads.
- **Stretch Tasks Implemented**:
  - `GET /users/profile` using `@Req()` to retrieve the authenticated user from the request.
  - Rate limiting on `/auth/login` using `@nestjs/throttler`.

---

## Schema Decisions

Book references Genre via a genreId foreign key rather than embedding the genre name directly, because many books share one genre and genres are managed independently (renaming a genre should not require updating every book). User stores a `role` field using a Role enum so Postgres and TypeScript both reject any value other than PATRON or LIBRARIAN.

### Detailed Architecture Rationale

- **Normalization vs. Duplication**:
  Embedding genre data directly in each book record would cause data anomalies. If a genre's title or categorization changes (e.g., from "Sci-Fi" to "Science Fiction"), every matching book record would require a write update in an embedded design. A normalized foreign key relation (`genreId -> Genre.id`) guarantees single-source-of-truth consistency.
- **Slug Support for URLs**:
  The `Genre` model includes a unique `slug` (e.g., `science-fiction`), enabling SEO-friendly routing (`/genres/science-fiction`) without exposing internal database IDs or requiring query-time string manipulation.
- **Strict Role-Based Access**:
  Utilizing a native PostgreSQL enum for `Role` (`PATRON`, `LIBRARIAN`) ensures type safety across both database constraints and the TypeScript application layer, preventing invalid roles at compile time and runtime.
- **Stretch Entity - Review Relation**:
  The `Review` model links a `User` and a `Book` with foreign keys (`userId` and `bookId`), supporting user feedback, numeric ratings, and comments while maintaining referential integrity.

---

## Stretch Note: Modeling in Prisma vs. a Document Database

One prominent difference when modeling data in Prisma (with a relational database like PostgreSQL) versus a document database (like MongoDB) is **explicit schema enforcement and relationship directionality**.

In a document database (e.g., MongoDB / Mongoose):
- Relationships are often modeled by embedding sub-documents (e.g., an array of reviews directly inside the book document, or storing genre as an embedded object).
- Schema changes are often loose; orphaned references can easily occur because foreign key constraints do not exist natively at the storage engine level.
- Denormalization is common to optimize read speeds at the expense of write-time synchronization.

In Prisma (relational with PostgreSQL):
- Every relation requires bidirectional declaration in the schema (`Book` defines `genre Genre @relation(...)`, and `Genre` must define `books Book[]`).
- Referential integrity is strictly maintained by the database engine: attempting to insert a book with a non-existent `genreId` or deleting a referenced genre without handling cascades triggers a foreign key constraint violation.
- Migrations (`prisma migrate dev` / `prisma migrate deploy`) explicitly track and version structural transitions using reproducible SQL scripts, preventing schema drift across environments.

---

## API Endpoints Reference

### Authentication
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/auth/register` | Public | Register a new user (`email`, `password`, optional `role`) |
| `POST` | `/auth/login` | Public (Throttled) | Login and receive a JWT `access_token` |
| `GET` | `/users/profile` | Authenticated | Retrieve authenticated user profile |

### Genres (Catalog)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/genres` | Public | List all genres |
| `GET` | `/genres/:id` | Public | Get a single genre by ID |
| `POST` | `/genres` | Librarian Only | Create a new genre (`name`, optional `slug`) |
| `PATCH` | `/genres/:id` | Librarian Only | Update an existing genre |
| `DELETE` | `/genres/:id` | Librarian Only | Delete a genre |

### Books (Catalog)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/books` | Public | List books with pagination (`page`, `limit`), `genreId` filter, and `search` query (title or author) |
| `GET` | `/books/:id` | Public | Get a single book by ID with genre details |
| `POST` | `/books` | Librarian Only | Create a new book with DTO validation |
| `PATCH` | `/books/:id` | Librarian Only | Update book details |
| `DELETE` | `/books/:id` | Librarian Only | Delete a book |

---

## Getting Started

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL database instance (local or hosted e.g. Neon, Supabase)

### 2. Environment Setup
Inside the `api` folder:
```bash
cd api
cp .env.example .env
```
Ensure `DATABASE_URL` and `JWT_SECRET` are configured in `api/.env`.

### 3. Install Dependencies & Build
```bash
npm install
npm run build
```

### 4. Database Migration & Seeding
```bash
npx prisma migrate dev --name init
npm run seed
```

### 5. Start the Application
```bash
npm run start:dev
```
The server will run on `http://localhost:3000`.

---

## Postman Collection

Import `docs/postman_collection.json` into Postman to test all endpoints.
- Preconfigured requests include `Register`, `Login`, `Profile`, full `Genre` CRUD, and `Book` search/filtering/pagination/CRUD.
- The `Login` requests automatically save the JWT token to `{{patron_token}}` and `{{librarian_token}}` collection variables for easy testing of protected routes.
