# 🍽️ Recipe Book App

A user-friendly, visually rich Recipe Book platform that allows users to explore, manage, and share recipes. Built as a single-page application (SPA) for food lovers to discover top-rated recipes, add their own, and save favorites—all from any device.

## 🔗 Live Site

👉 [Visit Live Site](https://recipe-book-app-4e243.web.app/)

---

## ✨ Key Features

- 🔐 **Secure Authentication**  
    Google Sign-In with strong password rules.

- ❤️ **Top Recipes Section**  
    Displays 6 most-liked recipes using MongoDB queries.

- ❤️ **Filter Recipes by Cuisine Type**  
    Displays 6 most-liked recipes using MongoDB queries.

- 🧾 **Custom Recipe Management**  
    Users can add, edit, and delete their own recipes.

- 📱 **Fully Responsive Design**  
    Mobile-first layout using Tailwind CSS.

- 💾 **Private Route Protection**  
    Auth-protected views like "Add Recipe" and "My Recipes".

---

## 🚀 Tech Stack

**Frontend**

- React.js (Vite)
- React Router DOM
- Firebase Auth
- Tailwind CSS
- Axios

**Backend**

- Node.js + Express.js
- MongoDB Atlas
- CORS for API security

---

## 🧠 Project Architecture

- **SPA** using React communicates with a RESTful Node API.
- **JWT Auth Flow** secures protected routes.
- **React Hooks** manage state.
- **MongoDB** handles dynamic content (recipes, users).
- **Axios** handles API requests.

## 🛠️ Deployment

- Frontend: Firebase
- Backend: Vercel
- Database: MongoDB Atlas (cloud-hosted NoSQL DB).

## Future Tasks

- Recipe Reviews and Ratings
- Image Upload via Cloudinary
- Search & Filter by tags/ingredients

---

## ⚙️ Installation

### 🔧 Frontend

```bash
git clone https://github.com/your-username/recipe-book-app.git
cd recipe-book-app
npm install
```

### Create a .env file in the root:

```bash
VITE_API_BASE_URL=https://your-backend-url.com/api
VITE_FIREBASE_API_KEY=your-firebase-api-key
```

### Start the dev server:

```bash
cd backend
npm install
npm start

```

### Add a .env file with:

```bash
PORT=5000
MONGODB_URI=your-mongodb-uri
JWT_SECRET=your-jwt-secret


```
