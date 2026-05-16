# 🍽️ Terrace Grill - Restaurant Management App

![Terrace Grill Banner](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop)

A full-stack web application for managing a modern restaurant. Features a beautiful customer-facing website for viewing the menu and making reservations, alongside a secure Manager Dashboard for tracking live analytics, revenue, and table availability.

🚀 **Live Manager Dashboard:** [View Live Dashboard](https://restaurant-app-oqyq.vercel.app/dashboard.html)  
🚀 **Live Customer Site:** [View Live Website](https://restaurant-app-oqyq.vercel.app/)

## ✨ Features

### Customer Portal
*   **Interactive Menu:** Filterable menu categories (Starters, Tandoor, Main Course, etc.) with prices and descriptions.
*   **Table Booking System:** Customers can select the number of guests and preferred time, and the system automatically assigns an appropriate vacant table.
*   **SMS Confirmations:** Fully integrated with Twilio to send automated SMS booking confirmations directly to the customer's phone.
*   **Dynamic Gallery:** Image gallery showing the restaurant's ambiance.

### Manager Dashboard (Analytics)
*   **Live Statistics:** Real-time tracking of current active customers, today's bookings, and daily revenue.
*   **Visual Data:** Interactive charts (built with Chart.js) visualizing customer traffic trends over the week and revenue generation.
*   **Table Management System:** Live overview of 20 restaurant tables, showing their seating capacity, current status (`vacant` or `occupied`), and the name of the booking.

## 🛠️ Technology Stack

**Frontend:**
*   HTML5 / CSS3 / Vanilla JavaScript
*   Chart.js (for data visualization)
*   Deployed on Vercel

**Backend:**
*   Node.js & Express.js
*   CORS & Express JSON parser
*   Twilio API (for SMS notifications)
*   In-memory state management for lightning-fast table updates

## 📂 Project Structure

```text
restaurant-app/
├── frontend/             # Customer UI and Manager Dashboard
│   ├── index.html        # Main Landing Page
│   ├── dashboard.html    # Manager Analytics Dashboard
│   ├── booking.html      # Table Reservation System
│   ├── script.js         # Frontend Logic & API calls
│   └── style.css         # Styling and Responsive Design
│
└── backend/              # Node.js API Server
    ├── server.js         # Core Express application logic
    ├── package.json      # Dependencies (Express, Twilio, etc.)
    └── .env              # Environment Variables (Twilio Keys)
```

## 🚀 Running Locally

To run this project on your own machine, you will need to start both the backend server and the frontend interface.

### 1. Setup the Backend
Open your terminal and navigate to the backend folder:
```bash
cd backend
npm install
```

**Optional - SMS Setup:**
If you want SMS notifications to work, open `server.js` and replace the Twilio placeholder keys with your actual Twilio Account SID, Auth Token, and Phone Number.

Start the API server:
```bash
npm start
# Server will run on http://localhost:5000
```

### 2. Setup the Frontend
Since the frontend uses standard HTML/JS, you can simply open the project in VS Code and use the **Live Server** extension to open `frontend/index.html`. 

Alternatively, if you have `serve` or `http-server` installed via npm:
```bash
cd frontend
npx serve
```

## 🌐 API Endpoints

The backend Express server exposes the following REST API endpoints:
*   `GET /api/tables` - Returns all 20 tables and their current vacancy status.
*   `GET /api/stats` - Returns live customer counts, total daily bookings, and total daily revenue.
*   `POST /api/bookings` - Accepts `name`, `phone`, `guests`, `datetime`. Assigns a table and triggers a Twilio SMS.
*   `POST /api/orders` - Processes customer food orders and adds to the daily revenue total.
