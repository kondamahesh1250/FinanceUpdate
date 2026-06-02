# 💰 Finance Dashboard (MERN Stack)

A full-stack **Finance Dashboard System** built using **React, Node.js, Express, and MongoDB** with **role-based access control (RBAC)**.

---

# 🚀 Features

## 🔐 Authentication & Authorization

* JWT-based authentication
* Role-based access control:

  * **Viewer** → Dashboard only
  * **Analyst** → Dashboard + Records (read-only)
  * **Admin** → Full access (CRUD + Admin Panel)

---

## 💰 Financial Records Management

* Create, Read, Update, Delete records (Admin only)
* Fields:

  * Amount
  * Type (Income / Expense)
  * Category
  * Date
  * Notes

---

## 📊 Dashboard Analytics

* Total Income
* Total Expense
* Net Balance
* Category-wise totals (Chart.js)

---

## 🛡️ Access Control (Backend Enforced)

* Viewer → Cannot access records API
* Analyst → Read-only access
* Admin → Full control

---

# 🏗️ Tech Stack

## Frontend

* React.js
* Axios
* React Router
* Chart.js

## Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT (Authentication)
* bcrypt (Password hashing)

---

# 📁 Project Structure

```
finance-dashboard/
│
├── client/                # React Frontend
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── styles/
│
├── server/                # Node.js Backend
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── app.js
```

---

# ⚙️ Setup Instructions

## 🔽 1. Clone Repository

```bash
git clone <your-repo-url>
cd finance-dashboard
```

---

## 🖥️ 2. Backend Setup

```bash
cd server
npm install
```

### 🔐 Create `.env` file

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### ▶️ Run Backend

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## 🌐 3. Frontend Setup

```bash
cd client
npm install
npm start
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🔑 API Endpoints

## Auth

* `POST /api/auth/register`
* `POST /api/auth/login`

## Records

* `GET /api/records` → Analyst, Admin
* `POST /api/records` → Admin only
* `PUT /api/records/:id` → Admin only
* `DELETE /api/records/:id` → Admin only

## Dashboard

* `GET /api/dashboard` → Viewer, Analyst, Admin

---

# 👥 Role-Based Access Summary

| Feature        | Viewer | Analyst | Admin |
| -------------- | ------ | ------- | ----- |
| Dashboard      | ✅      | ✅       | ✅     |
| View Records   | ❌      | ✅       | ✅     |
| Create Records | ❌      | ❌       | ✅     |
| Update/Delete  | ❌      | ❌       | ✅     |
| Admin Panel    | ❌      | ❌       | ✅     |

---

# 🧠 How It Works

1. User registers and logs in
2. Backend returns JWT token
3. Token stored in `localStorage`
4. Each request sends token via headers
5. Backend verifies token and role
6. Access granted/restricted based on role

---

# 🔥 Future Improvements

* Refresh Token Authentication
* Pagination & Filtering
* Advanced Charts (Line, Pie)
* Admin User Management
* Dark Mode UI
* Deployment (Render + Vercel)

---

# ⭐ Conclusion

This project demonstrates:

* Full-stack development (MERN)
* Secure authentication & authorization
* RESTful API design
* Real-world dashboard implementation

---