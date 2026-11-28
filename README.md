# url-shortener

A simple URL shortener service built with Node.js, Express, and MongoDB.

## Features

- Shorten long URLs into compact links
- Redirect to original URLs
- Track click counts
- RESTful API

## Local development

Prerequisites: Node.js, npm, and Docker with the Compose plugin.

1. Clone the repository:
   ```
   git clone <repository-url>
   cd url-shortener
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Copy `.env.example` to `.env`:
   ```sh
   cp .env.example .env
   ```

   The example connects to the local MongoDB container and serves the app at
   `http://localhost:3000`. Adjust `PORT` and `BASE` together if you use a
   different port. Set `ADMIN_TOKEN` to a long random secret only if you need
   access to the admin endpoint.

4. Start MongoDB:
   ```sh
   docker compose up -d
   ```

5. Start the development server:
   ```sh
   npm run dev
   ```

Open `http://localhost:3000` (or the port specified in `.env`). MongoDB listens
only on `127.0.0.1:27017` without authentication, for local development. If
the port is already in use by another MongoDB instance, stop that instance
before starting Compose.

The database is stored in a Docker named volume and persists when the container
is stopped or removed. To stop MongoDB, run `docker compose down`; avoid
`docker compose down -v` unless you intend to delete the stored data. Use
`docker compose logs -f mongodb` to inspect its logs. For deployment, configure
`MONGO_URI` to point to your managed database instead of the local container.

## API Endpoints

### Shorten a URL
- **POST** `/api/short`
- **Body**: `{ "origUrl": "https://example.com" }`
- Only HTTP and HTTPS URLs are accepted.
- **Response**: JSON object with the shortened URL details

### Redirect to Original URL
- **GET** `/api/:urlId`
- Redirects to the original URL and increments click count

### Get All URLs (Admin)
- **GET** `/api/`
- Set `ADMIN_TOKEN` in `.env` and send `Authorization: Bearer <token>`.
- If no token is configured, the endpoint is disabled. Keep this token secret and use HTTPS outside local development.
- **Response**: JSON array of all shortened URLs

## Technologies Used

- Node.js
- Express.js
- MongoDB (via Mongoose)
- nanoid (for generating short IDs)
- CORS
- Morgan (logging)
- dotenv
