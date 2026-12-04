# Library Management System

NestJS, Prisma, PostgreSQL API with a React/Vite patron catalog.

## API
From api/: npm install; copy .env.example to .env and configure DATABASE_URL/JWT_SECRET; npx prisma migrate dev; npx prisma generate; npm run seed; npm run start:dev.

## Client
From client/: npm install; npm run dev. Configure VITE_API_URL in client/.env (defaults to http://localhost:3000).

Catalog: GET /books?genreId=&search=&page=&limit=, GET /books/:id, GET /genres. UI supports responsive grid, debounced title/author search, genre filter, title/author sorting, skeleton/loading, error, and empty states.

Borrowing: POST /borrow-requests and GET /borrow-requests/mine require a JWT. PATCH /borrow-requests/:id is librarian-only. A return records returnDate and calculates a fine at 10 per late day.

Bookings: GET /spaces lists study spaces; authenticated POST /bookings checks time overlap and returns 409 for an existing confirmed booking.

Fine calculator tests: run npm test from api/.
