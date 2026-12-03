# 🎉 EventHive API

> **Event & Ticket Booking Platform**: a modular backend for managing community events, seat-based ticket reservations, and role-based event organization.

## 🔗 Links

| | |
|---|---|
| **Live API** | `https://your-app.onrender.com` |
| **GitHub Repo** | `https://github.com/your-username/eventhive-api` |
| **Interview Video** | `https://drive.google.com/...` or `https://youtu.be/...` |

---

## 📖 Overview

EventHive lets **organizers** publish events and **attendees** (or organizers) book tickets against a finite seat inventory.

- JWT-based authentication with role-based authorization (`attendee`, `organizer`)
- Seat inventory kept consistent on booking, cancellation, and event updates
- Price calculated server-side: `total_price = tickets_booked * event.price`
- Organizers cannot book their own events
- Events with confirmed bookings cannot be deleted
- Consistent response envelope and centralized error handling

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| Node.js (LTS) | Runtime |
| TypeScript | Strict mode |
| Express 5 | HTTP framework |
| PostgreSQL | Database (native `pg` `Pool`, **no ORM**) |
| Raw SQL | Parameterized queries (`$1, $2`) everywhere |
| bcrypt | Password hashing |
| jsonwebtoken | Token signing & verification |
| Zod | Request validation |

## 🏗️ Architecture

Feature-based modules with a layered flow:

```
route → controller → service → repository → PostgreSQL
```

- **Route**: URL mapping, auth/role/validation middleware
- **Controller**: parses the request, sends the response
- **Service**: business rules (ownership, seat checks, pricing)
- **Repository**: the only layer that runs SQL

Errors are thrown as `AppError` and handled by a single error middleware.

```
├── README.md
├── schema.sql
├── .env.example
├── package.json
├── tsconfig.json
└── src/
    ├── app.ts
    ├── server.ts
    ├── config/
    │   ├── db.ts
    │   └── env.ts
    ├── middleware/
    │   ├── auth.middleware.ts
    │   └── error.middleware.ts
    ├── utils/
    └── modules/
        ├── auth/
        ├── event/
        └── booking/
```

## 🗄️ Database Schema

Full DDL with all constraints is in [`schema.sql`](./schema.sql).

**users**: `id`, `name`, `email` (unique), `password` (hashed), `role` (`attendee` | `organizer`, default `attendee`), `created_at`, `updated_at`

**events**: `id`, `title`, `description`, `category`, `date`, `location`, `total_seats` (> 0), `available_seats` (0 ≤ x ≤ `total_seats`), `price` (≥ 0, 2 decimals), `organizer_id` → `users.id`, `created_at`, `updated_at`

**bookings**: `id`, `event_id` → `events.id` (cascade delete), `attendee_id` → `users.id`, `tickets_booked` (> 0), `total_price`, `status` (`confirmed` | `cancelled`, default `confirmed`), `created_at`, `updated_at`

## 🚀 Getting Started

### Prerequisites

- Node.js 22.x or 24.x
- A PostgreSQL database (local, Neon, Supabase, or Aiven)

### Installation

```bash
git clone https://github.com/your-username/eventhive-api.git
cd eventhive-api
npm install
```

### Environment Variables

Copy `.env.example` to `.env`:

```env
PORT=5000
DATABASE_URL=postgresql://user:password@host:5432/eventhive
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
```

### Database Setup

```bash
psql "$DATABASE_URL" -f schema.sql
```

### Run

```bash
npm run dev     # development with watch mode
npm run build   # compile TypeScript
npm start       # run the compiled build
```

---

## 🔐 Authentication

Protected endpoints require a JWT in the `Authorization` header. Both formats are accepted:

```
Authorization: Bearer <JWT_TOKEN>
Authorization: <JWT_TOKEN>
```

- JWT payload: `{ "id": <user id>, "role": "<role>" }`
- Missing, malformed, expired, or invalid token → `401`
- Valid token, wrong role → `403`
- For `:id` routes, existence is checked first (`404`), then ownership (`403`)

## 📦 Response Format

**Success**

```json
{
  "success": true,
  "message": "Operation description",
  "data": {}
}
```

**Error**

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [{ "field": "tickets_booked", "message": "Must be at least 1" }]
}
```

Stack traces and raw SQL errors are never exposed.

---

## 🌐 API Reference

Base path: `/api/v1`

| # | Method | Endpoint | Access |
|---|---|---|---|
| 1 | POST | `/auth/signup` | Public |
| 2 | POST | `/auth/login` | Public |
| 3 | POST | `/events` | Organizer |
| 4 | GET | `/events` | Public |
| 5 | GET | `/events/:id` | Public |
| 6 | PATCH | `/events/:id` | Organizer (owner) |
| 7 | DELETE | `/events/:id` | Organizer (owner) |
| 8 | POST | `/bookings` | Authenticated |
| 9 | GET | `/bookings` | Authenticated |
| 10 | PATCH | `/bookings/:id/cancel` | Authenticated (owner) |

### 1. Register

`POST /api/v1/auth/signup`

`role` is optional (`attendee` by default).

```json
{
  "name": "Sarah Connor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

**201 Created**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "Sarah Connor",
    "email": "sarah@eventhive.com",
    "role": "organizer",
    "created_at": "2026-11-15T09:00:00.000Z",
    "updated_at": "2026-11-15T09:00:00.000Z"
  }
}
```

Errors: `400` validation failure · `409` email already registered

### 2. Login

`POST /api/v1/auth/login`

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

**200 OK**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com",
      "role": "organizer"
    }
  }
}
```

Errors: `400` validation failure · `401` invalid email or password

### 3. Create Event

`POST /api/v1/events` · **Organizer only**

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TS patterns and modular design.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

**201 Created**

```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": 1,
    "title": "TypeScript Advanced Architecture",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 50,
    "available_seats": 50,
    "price": "1500.00",
    "organizer_id": 1,
    "created_at": "2026-11-15T10:30:00.000Z",
    "updated_at": "2026-11-15T10:30:00.000Z"
  }
}
```

`organizer_id` comes from the JWT, and `available_seats` starts equal to `total_seats`.

Errors: `400` · `401` · `403` not an organizer

### 4. Get All Events

`GET /api/v1/events` or `GET /api/v1/events?search=TypeScript`

- `search` (optional): case-insensitive partial match (`ILIKE`) on `title` or `description`
- Ordered by `created_at` descending
- Empty result returns `200` with `"data": []`

**200 OK**: `data` is an array of event objects (same shape as Create Event).

### 5. Get Single Event

`GET /api/v1/events/:id`

**200 OK**

```json
{
  "success": true,
  "message": "Event retrieved successfully",
  "data": {
    "id": 1,
    "title": "TypeScript Advanced Architecture",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 50,
    "available_seats": 50,
    "price": "1500.00",
    "organizer_id": 1,
    "organizer": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com"
    },
    "created_at": "2026-11-15T10:30:00.000Z",
    "updated_at": "2026-11-15T10:30:00.000Z"
  }
}
```

Errors: `400` invalid id · `404` event not found

### 6. Update Event

`PATCH /api/v1/events/:id` · **Organizer (owner only)**

Updatable: `title`, `description`, `category`, `date`, `location`, `total_seats`, `price` (at least one required). Only provided fields change.

```json
{
  "title": "TypeScript Masterclass",
  "total_seats": 60
}
```

**Seat adjustment rule:** when `total_seats` changes, `available_seats = new_total_seats - confirmed tickets sold`. If that would be negative → `400`. Price changes affect only future bookings.

**200 OK**: returns the updated event object.

Errors: `400` validation / empty body / `total_seats` below tickets sold · `401` · `403` not the owner · `404`

### 7. Delete Event

`DELETE /api/v1/events/:id` · **Organizer (owner only)**

Deletion is blocked if the event has any `confirmed` bookings. Remaining `cancelled` bookings are removed with the event (cascade).

**200 OK**

```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": null
}
```

Errors: `400` has confirmed bookings · `401` · `403` not the owner · `404`

### 8. Book Tickets

`POST /api/v1/bookings` · **Authenticated**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

Rules, in order:

1. Event not found → `404`
2. Caller is the event's organizer → `403`
3. Event date already passed → `400`
4. `available_seats < tickets_booked` → `400`
5. `total_price = event.price * tickets_booked`
6. Seats are decremented and the booking is inserted as `confirmed`

**201 Created**

```json
{
  "success": true,
  "message": "Tickets booked successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "3000.00",
    "status": "confirmed",
    "created_at": "2026-11-15T11:15:00.000Z",
    "updated_at": "2026-11-15T11:15:00.000Z"
  }
}
```

### 9. Get My Bookings

`GET /api/v1/bookings` · **Authenticated**

Returns only the caller's bookings, newest first.

**200 OK**

```json
{
  "success": true,
  "message": "Bookings retrieved successfully",
  "data": [
    {
      "id": 1,
      "event": {
        "id": 1,
        "title": "TypeScript Masterclass",
        "date": "2026-12-10T10:00:00.000Z",
        "location": "Dhaka Tech Hub"
      },
      "tickets_booked": 2,
      "total_price": "3000.00",
      "status": "confirmed",
      "created_at": "2026-11-15T11:15:00.000Z"
    }
  ]
}
```

### 10. Cancel Booking

`PATCH /api/v1/bookings/:id/cancel` · **Authenticated (booking owner)**

Rules, in order:

1. Booking not found → `404`; belongs to another user → `403`
2. Already cancelled → `409`
3. Event date already passed → `400`
4. Status set to `cancelled` and `tickets_booked` returned to `available_seats`

**200 OK**

```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "3000.00",
    "status": "cancelled",
    "created_at": "2026-11-15T11:15:00.000Z",
    "updated_at": "2026-11-15T12:00:00.000Z"
  }
}
```

---

## 🚨 Status Codes

| Code | Meaning |
|---|---|
| `200` | Successful GET, PATCH, DELETE |
| `201` | Resource created |
| `400` | Validation failure, insufficient seats, event passed, `total_seats` below sold, delete blocked |
| `401` | Missing, expired, or invalid token |
| `403` | Wrong role, organizer booking own event, or resource owned by someone else |
| `404` | Resource not found |
| `409` | Duplicate email or already-cancelled booking |
| `500` | Unexpected server or database error |

## 🔒 Security Notes

- Passwords hashed with bcrypt, never returned in responses
- Every query is parameterized; user input is never concatenated into SQL
- JWT verified with a pinned secret and expiry
- Database-level `CHECK`, `UNIQUE`, `NOT NULL`, and foreign key constraints back up application validation

## 🎤 Interview Video

Questions answered:

1. _(Question 1)_
2. _(Question 2)_

📹 **Video1:** `https://drive.google.com/file/d/13eXzwFaj5u3n-KZDdMWo7YE6DEF3-SmK/view`
📹 **Video2:** `https://drive.google.com/file/d/16u6WStzaL17yIQE0ifVykkNGnuSSle0b/view`
## 👤 Author

**Sakib**: [GitHub](https://github.com/SIUUU-SAKIB/Assingment_2_NL)
