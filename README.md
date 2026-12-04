# Library Management System

NestJS, Prisma, PostgreSQL API with a React/Vite patron catalog.

## API

From `api/`: run `npm install`; copy `.env.example` to `.env` and configure `DATABASE_URL` and `JWT_SECRET`; run `npx prisma migrate dev`, `npx prisma generate`, `npm run seed`, then `npm run start:dev`.

## Client

From `client/`: run `npm install` and `npm run dev`. Configure `VITE_API_URL` in `client/.env` (defaults to `http://localhost:3000`).

## API endpoints

- Catalog: `GET /books?genreId=&search=&page=&limit=`, `GET /books/:id`, and `GET /genres`. The UI supports responsive grid, debounced title/author search, genre filter, sorting, and loading/error/empty states.
- Borrowing: `POST /borrow-requests` and `GET /borrow-requests/mine` require a JWT. `PATCH /borrow-requests/:id` is librarian-only. A return records `returnDate` and calculates a fine on the server at 10 per late day.
- Bookings: `GET /spaces` lists study spaces. Authenticated `POST /bookings` checks time overlap and returns HTTP 409 for an existing confirmed booking.
- Admin: all `/admin/*` routes require a valid JWT and the `LIBRARIAN` role. `GET /admin/borrow-requests` lists requests (optionally filtered with `?status=REQUESTED`), `PATCH /admin/borrow-requests/:id` updates a request status using the same server-side fine calculation, and `GET /admin/bookings` lists bookings (optionally filtered with `?date=YYYY-MM-DD`).

## Tests

Run `npm test` from `api/` to execute the fine-calculator unit tests.
