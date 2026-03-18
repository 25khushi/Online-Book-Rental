# Book Rental Server (MongoDB)

## 1) Setup MongoDB

- Install MongoDB Community Server, then start the **MongoDB** service
  - `Win + R` → `services.msc` → start **MongoDB Server**
- Or run manually:
  - Create folder: `C:\data\db`
  - Run: `mongod --dbpath C:\data\db`

## 2) Configure environment

Create `server/.env` (copy from `.env.example`):

```
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
MONGODB_URI=mongodb://127.0.0.1:27017/book_rental
JWT_SECRET=replace_me_with_a_long_random_secret
```

## 3) Run server

```
npm install
npm run dev
```

Server URL: `http://localhost:5000`

## 4) Verify connection (very important)

Open in browser or Postman:

- `GET /api/health`
- `GET /api/debug/db` → shows which DB + collections are used

Example:

```json
{ "ok": true, "dbName": "book_rental", "collections": ["orders","books"] }
```

## Orders API (CRUD)

- `GET /api/orders`
- `GET /api/orders/:id`
- `POST /api/orders`
- `PUT /api/orders/:id`
- `DELETE /api/orders/:id`

## Books API (CRUD)

- `GET /api/books`
- `GET /api/books/:bookId`
- `POST /api/books`
- `PUT /api/books/:bookId`
- `DELETE /api/books/:bookId`

### Create book payload

```json
{
  "bookId": 101,
  "title": "Atomic Habits",
  "author": "James Clear",
  "pricePerDay": 10,
  "minDays": 5,
  "image": "/Img/books/nonfiction1.jpg",
  "desc": "Build better habits",
  "category": "Self-Help",
  "isActive": true
}
```

