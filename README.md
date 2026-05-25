# 💸 TrackIt — Personal Finance & Expense Analytics Dashboard

A full-stack personal finance dashboard built with **NestJS** (backend) and **React + Vite + Tailwind CSS** (frontend).

## 🏗️ Project Structure

```
TrackIt/
├── trackit-backend/     # NestJS REST API + TypeORM + SQLite
└── trackit-frontend/    # React + Vite + Tailwind + Recharts
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ and **npm** v9+

### 1. Install & Run the Backend

```bash
cd trackit-backend
npm install
npm run start:dev
```

> API will be live at **http://localhost:3000**

### 2. Install & Run the Frontend

```bash
cd trackit-frontend
npm install
npm run dev
```

> Dashboard will be live at **http://localhost:5173**

---

## 🔌 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/expenses` | Create a new expense |
| `GET` | `/expenses` | Get all expenses (sorted by date) |
| `GET` | `/expenses/analytics` | Get spending analytics by category |
| `GET` | `/expenses/:id` | Get a single expense |
| `PATCH` | `/expenses/:id` | Update an expense |
| `DELETE` | `/expenses/:id` | Delete an expense |

### Analytics Response Shape
```json
{
  "totalSpent": 4250.50,
  "transactionCount": 12,
  "topCategory": "Food",
  "byCategory": [
    { "category": "Food", "total": 1800, "count": 5, "percentage": 42.3 }
  ]
}
```

---

## 🧱 Tech Stack

### Backend
- **NestJS** — structured, opinionated Node.js framework
- **TypeORM** — database ORM with entity decorators
- **better-sqlite3** — fast local SQLite database (auto-creates `database.sqlite`)
- **class-validator** — DTO validation decorators
- **class-transformer** — transforms incoming payloads to typed objects

### Frontend
- **React 18** — UI library
- **Vite** — fast build tool and dev server
- **Tailwind CSS v3** — utility-first styling
- **Recharts** — composable chart library
- **Axios** — HTTP client for API calls

---

## 📊 Features

- ✅ Add, edit, and delete expenses
- ✅ Category-based analytics with `reduce()` aggregation
- ✅ Pie chart and Bar chart toggle view
- ✅ Metric cards: Total Spent (₹), Top Category, Transaction Count
- ✅ Inline row editing in expense table
- ✅ Dark mode only — premium UI
- ✅ Loading skeletons, error states, and success toasts
- ✅ Fully typed (TypeScript throughout)
- ✅ SQLite — zero setup database, file-based persistence

---

## 🎓 Notes

- `synchronize: true` in TypeORM config auto-creates tables in development. **Disable this in production.**
- The SQLite database file (`database.sqlite`) is created automatically on first run inside `trackit-backend/`.
- CORS is configured for `http://localhost:5173` only.
