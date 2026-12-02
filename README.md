# CineBook

React/Vite frontend with a Spring Boot API and MySQL database.

## Run locally

Requirements: Node.js, Java 21+, Maven, and a locally running MySQL 8 server. Create a `cinebook` database. Set your local MySQL credentials in `backend/.env` (copy `backend/.env.example` if needed). The `.env` file is ignored by Git.

```powershell
cd backend
mvn spring-boot:run
```

In a second terminal from the repository root:

```powershell
npm install
npm run dev
```

Open the Vite URL, usually http://localhost:5173. Vite proxies `/api` to Spring Boot on port 8080. If MySQL is not on `localhost:3306`, change `DB_URL` in `backend/.env` as well. The API applies the Flyway migration automatically and seeds three cinemas, six films, and seven days of example showtimes. Accounts and bookings persist in MySQL; restarting the app retains them.

## API

Public: `GET /api/cinemas`, `GET /api/cinemas/{id}`, `GET /api/movies?cinemaId=1`, `GET /api/movies/{id}`, `GET /api/showtimes/{id}`.

Accounts: `POST /api/auth/register` with `name`, `email`, `password`; `POST /api/auth/login` with `email`, `password`; `GET /api/auth/me`; `POST /api/auth/logout`. Login and registration return an opaque bearer token valid for seven days. Passwords are BCrypt hashed, and only a SHA-256 hash of each token is stored in MySQL.

Authenticated: `GET /api/saved`, `PUT /api/saved/{movieId}`, `DELETE /api/saved/{movieId}`, `GET /api/bookings`, `POST /api/bookings` with `{ "showtimeId": 1, "seats": ["A1", "A2"] }`. Send `Authorization: Bearer <token>`. The booking API validates seats, limits each booking to eight seats, charges the showtime price plus LKR 100 per seat, and prevents duplicate reservations with a database constraint and transaction lock. Payment processing and QR generation are not implemented.

## Checks

```powershell
npm run build
npm run lint
cd backend
mvn test
```
