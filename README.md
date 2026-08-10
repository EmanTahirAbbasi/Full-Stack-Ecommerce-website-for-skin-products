# How to Run the Project

## Prerequisites

- Node.js (the project was run on v22 in this session)
- MongoDB running locally on `localhost:27017` (the database `ecommerce_secure` is auto-created)

## Steps

### 1. Backend

```bash
cd backend
npm install          # if node_modules is missing
npm start            # or: npm run dev   -> http://localhost:5000
```

### 2. Frontend (in a second terminal)

```bash
cd client
npm install          # if node_modules is missing
npm run dev          # -> http://localhost:5173
```

- Open `http://localhost:5173` in a browser.
- The backend seeds the default admin accounts on first start (see Admin Details below).
- Product images are served from `backend/uploads/` and `client/public/Images/`.

## 3. Admin Details

- **Email:** admin@skinproducts.com
- **Password:** admin123
