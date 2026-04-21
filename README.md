# 🏫 School Management API

A REST API built with **Node.js**, **Express.js**, and **MySQL** that lets you add schools and retrieve them sorted by proximity using the Haversine formula.

---

## 📁 Project Structure

```
school-management-api/
├── src/
│   ├── server.js                  # Entry point
│   ├── config/
│   │   └── db.js                  # MySQL connection pool
│   ├── controllers/
│   │   └── schoolController.js    # Business logic + Haversine
│   ├── middleware/
│   │   └── validate.js            # Input validation
│   └── routes/
│       └── schoolRoutes.js        # Route definitions
├── postman/
│   └── SchoolManagement.postman_collection.json
├── database.sql                   # DB + table setup script
├── .env.example                   # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

---

## ⚡ Quick Start

### 1 · Prerequisites
- Node.js v18+
- MySQL 8.0+

### 2 · Clone & Install
```bash
git clone <your-repo-url>
cd school-management-api
npm install
```

### 3 · Configure Environment
```bash
cp .env.example .env
# Open .env and fill in your MySQL credentials
```

PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=<your Mysql password >
DB_NAME=school_management

### 4 · Set Up Database
```bash
mysql -u root -p < database.sql
```
This creates the `school_management` database, the `schools` table, and seeds 5 sample rows.

### 5 · Start the Server
```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```
The server starts at **http://localhost:3000**

---

## 📡 API Reference

### `GET /`
Health check.

**Response 200**
```json
{
  "success": true,
  "message": "🏫 School Management API is running.",
  "version": "1.0.0"
}
```

---

### `POST /addSchool`
Add a new school to the database.

**Headers**
```
Content-Type: application/json
```

**Body**
| Field     | Type   | Required | Rules                        |
|-----------|--------|----------|------------------------------|
| name      | string | ✅       | Non-empty, max 255 chars     |
| address   | string | ✅       | Non-empty, max 500 chars     |
| latitude  | number | ✅       | Between -90 and 90           |
| longitude | number | ✅       | Between -180 and 180         |

**Example Request**
```json
{
  "name": "Delhi Public School",
  "address": "Mathura Road, New Delhi, Delhi 110003",
  "latitude": 28.5562,
  "longitude": 77.2410
}
```

**Response 201 – Created**
```json
{
  "success": true,
  "message": "School added successfully.",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Mathura Road, New Delhi, Delhi 110003",
    "latitude": 28.5562,
    "longitude": 77.241
  }
}
```

**Response 400 – Validation Error**
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": ["`name` is required and must be a non-empty string."]
}
```

**Response 409 – Duplicate Location**
```json
{
  "success": false,
  "message": "A school already exists at these coordinates."
}
```

---

### `GET /listSchools`
Fetch all schools sorted by proximity to the user's location.

**Query Parameters**
| Param     | Type   | Required | Description          |
|-----------|--------|----------|----------------------|
| latitude  | number | ✅       | User's latitude      |
| longitude | number | ✅       | User's longitude     |

**Example Request**
```
GET /listSchools?latitude=28.6139&longitude=77.2090
```

**Response 200**
```json
{
  "success": true,
  "message": "Schools fetched and sorted by proximity.",
  "userLocation": { "latitude": 28.6139, "longitude": 77.209 },
  "count": 3,
  "data": [
    {
      "id": 4,
      "name": "St. Columbas School",
      "address": "Ashok Place, New Delhi",
      "latitude": 28.6347,
      "longitude": 77.2063,
      "distanceKm": 2.35
    },
    {
      "id": 1,
      "name": "Delhi Public School",
      "address": "Mathura Road, New Delhi",
      "latitude": 28.5562,
      "longitude": 77.241,
      "distanceKm": 6.49
    }
  ]
}
```

---

## 🧮 Distance Algorithm

The Haversine formula calculates the great-circle distance between two points on Earth:

```
a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlng/2)
distance = 2R × atan2(√a, √(1−a))
```
where **R = 6371 km** (Earth's radius).

---

## 🚀 Deployment (Render.com — Free Tier)

1. Push your code to GitHub (ensure `.env` is in `.gitignore`).
2. Go to [render.com](https://render.com) → **New Web Service**.
3. Connect your repo; set:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables in the Render dashboard.
5. For MySQL, use [PlanetScale](https://planetscale.com) or [Railway](https://railway.app) (both have free tiers).

---

## 🧪 Postman Collection

1. Open Postman → **Import**.
2. Select `postman/SchoolManagement.postman_collection.json`.
3. Set the `baseUrl` collection variable to your live URL.
4. Run requests in order.

---

## 🛡️ Error Codes Summary

| Code | Meaning                        |
|------|--------------------------------|
| 200  | OK                             |
| 201  | School created successfully    |
| 400  | Validation error               |
| 404  | Route not found                |
| 409  | Duplicate school at location   |
| 500  | Internal server error          |
