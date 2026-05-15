# 🔗 URL Shortener

A production-grade URL shortening service built with Node.js, Express, PostgreSQL, and Redis. Converts long URLs into short, shareable links with redirect tracking and caching.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express.js v5 |
| Database | PostgreSQL (via `pg`) |
| Cache | Redis (via `ioredis`) |
| Validation | express-validator |
| Short Code Generation | nanoid |
| Environment | dotenv |

---

## 📁 Project Structure

```
url-shortener/
├── server.js                  # Entry point — Express setup, middleware, routes
├── Routes/
│   ├── shortURL.js            # POST /api/shorten
│   └── findURL.js             # GET /:shortCode
├── Services/
│   ├── shortUrlServices.js    # Business logic for shortening
│   └── findUrlServices.js     # Business logic for redirect
├── Repository/
│   ├── urlRepository.js       # DB write operations
├── Middleware/
│   └── validateUrl.js         # Input validation middleware
├── Database/
│   └── database.js            # PostgreSQL connection pool
├── Redis/
│   └── redis.js               # Redis client
├── .env                       # Environment variables (never commit this)
├── .env.example               # Environment variable template
└── README.md
```

---

## ⚙️ Architecture

This project follows a layered architecture with strict separation of concerns:

- **Routes** — Handle HTTP only. Receive request, validate, call service, return response.
- **Services** — Contain business logic. Orchestrate between repository and external services.
- **Repository** — Only layer that talks to the database. All SQL lives here.
- **Middleware** — Input validation runs before requests reach route handlers.

### Request Flow

```
POST /api/shorten
     ↓
Validation Middleware (express-validator)
     ↓
Route Handler
     ↓
Service Layer (generate short code via nanoid)
     ↓
Repository Layer (INSERT into PostgreSQL)
     ↓
Response: { shortUrl, shortCode, originalUrl }


GET /:shortCode
     ↓
Route Handler
     ↓
Service Layer
     ↓
Redis Cache check → Hit? → redirect(302, originalUrl) ✓
     ↓ Miss
PostgreSQL check → Found? → cache in Redis → redirect(302, originalUrl) ✓
     ↓ Not found
404 "Short URL not found"
```

---

## 🗄️ Database Schema

```sql
CREATE TABLE urls (
  id          SERIAL PRIMARY KEY,
  url         VARCHAR NOT NULL,
  short_code  VARCHAR(10) UNIQUE NOT NULL,
  click_count INTEGER DEFAULT 0,
  created_at  TIMESTAMP DEFAULT NOW()
);
```

---

## 📡 API Reference

### Shorten a URL

```
POST /api/shorten
```

**Request Body:**
```json
{
  "url": "https://www.amazon.com/very/long/url/that/needs/shortening"
}
```

**Success Response — 201:**
```json
{
  "message": "URL shortened successfully",
  "data": {
    "originalUrl": "https://www.amazon.com/very/long/url/that/needs/shortening",
    "shortCode": "xK9mP2d",
    "shortUrl": "http://localhost:4000/xK9mP2d"
  }
}
```

**Validation Error — 400:**
```json
{
  "success": false,
  "errors": ["Must be a valid URL"]
}
```

---

### Redirect to Original URL

```
GET /:shortCode
```

**Example:**
```
GET http://localhost:4000/xK9mP2d
```

**Success** — 302 redirect to original URL

**Not Found — 404:**
```json
{
  "message": "Short URL not found"
}
```

---

## 🔧 Local Setup

### Prerequisites

- Node.js v18+
- PostgreSQL running locally
- Redis running locally

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/url-shortener.git
cd url-shortener
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Fill in your values in `.env` — see the section below.

### 4. Set up the database

Connect to PostgreSQL and run:

```sql
CREATE DATABASE urlshortener;

\c urlshortener

CREATE TABLE urls (
  id          SERIAL PRIMARY KEY,
  url         VARCHAR NOT NULL,
  short_code  VARCHAR(10) UNIQUE NOT NULL,
  click_count INTEGER DEFAULT 0
);
```

### 5. Start Redis locally

```bash
redis-server
```

### 6. Start the server

```bash
npm start
```

Server runs at `http://localhost:4000`

---

## 🌍 Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=4000
BASE_URL=http://localhost:4000
NODE_ENV=development

# PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=urlshortener

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## 🧠 Key Technical Decisions

**Why nanoid for short code generation?**
Cryptographically random, URL-safe characters, extremely low collision probability. Industry standard for this use case.

**Why Redis caching?**
Redirect requests are read-heavy — the same short URL gets hit many times. Caching the short code → original URL mapping in Redis means most requests never touch the database. Significantly reduces DB load at scale.

**Why 302 instead of 301 for redirects?**
301 is a permanent redirect — browsers cache it and stop hitting your server. This would break click tracking since the browser redirects locally without incrementing the counter. 302 ensures every redirect hits your server, keeping analytics accurate.

**Why a Repository layer?**
All SQL is isolated in one layer. If the database or ORM ever changes, only the repository needs updating — routes and services are untouched.

---

## 🔮 Future Improvements

- [ ] User authentication — let users manage their own short URLs
- [ ] Custom short codes — let users define their own alias
- [ ] Click analytics — track clicks by time, location, device
- [ ] URL expiry — auto-expire short URLs after a set time
- [ ] Rate limiting — prevent abuse of the shorten endpoint
- [ ] Swagger API documentation

---

## 👨‍💻 Author

**Akash Drolia**
[GitHub](https://github.com/akashdrolia) · [LinkedIn](https://linkedin.com/in/akash-drolia09)
