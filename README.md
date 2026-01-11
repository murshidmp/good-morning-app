# Good Morning App

A full-stack application with React frontend, Node.js backend, and PostgreSQL database.

## 📁 Project Structure

```
good-morning-app/
├── client/          # React frontend (Vite)
├── server/          # Node.js backend (Express)
├── schema.sql       # PostgreSQL schema
└── README.md
```

## 🚀 Quick Start

### 1. Database Setup

```bash
# Start PostgreSQL and create database
psql -U postgres
CREATE DATABASE good_morning_app;
\c good_morning_app
```

Then run the schema:
```bash
psql -U postgres -d good_morning_app -f schema.sql
```

Or paste the contents of `schema.sql` directly into psql.

### 2. Backend Setup

```bash
cd server
npm install
npm start
```

Server runs on http://localhost:3001

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on http://localhost:5173

## 📡 API Endpoint

**POST /api/users**

Request:
```json
{
  "name": "John Doe",
  "phone": "1234567890",
  "email": "john@example.com"
}
```

Response (Success):
```json
{
  "message": "Data saved successfully",
  "user": { "id": 1, "name": "John Doe", ... }
}
```

## ✅ Testing

1. Open http://localhost:5173
2. Fill in the form and submit
3. Verify in PostgreSQL:
```sql
SELECT * FROM users;
```

## 🎥 Video Recording Checklist

- [ ] PostgreSQL terminal showing table
- [ ] React form submission
- [ ] API terminal logs
- [ ] SQL query showing inserted data
