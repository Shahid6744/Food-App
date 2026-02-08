# Food App 

A full-stack web application to explore, order, and enjoy your favorite meals online.

---

## Features

- Browse available food items with images, names, and prices
- Add items to cart and place orders
- User authentication (Sign Up / Login)
- Admin panel to manage food items and orders

---

## Tech Stack

- **Frontend:** React.js, Bootstrap
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Token)
- **File Uploads:** Multer (for food images)

---

## Getting Started

1. **Clone the repository**

```bash
git https://github.com/Shahid6744/Food-App
cd food-app

##Install dependencies
# Backend
cd backend
npm install

# Frontend
cd ../food-project
npm install
##Set up environment variables (.env in backend)
PORT=4500
MONGO_URI='mongodb://localhost:27017/restaurant'
USER_KEY=usersecretkey
##Run the app
# Backend
cd backend
nodemon server.js

# Frontend
cd ../food-project
npm run dev
