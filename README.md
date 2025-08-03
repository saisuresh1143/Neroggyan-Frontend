
# Doctor Appointment Booking App

A full-stack web application for booking appointments with doctors. The app displays a list of available doctors, their specialties, and allows users to book appointments via a popup form.

---

## 🛠️ Tools & Libraries Used

### 📦 Backend:
- **Node.js** – JavaScript runtime for server-side development
- **Express** – Web framework for Node.js
- **SQLite3** – Lightweight database engine

### 💻 Frontend:
- **React** – UI library for building the frontend
- **react-router-dom** – Client-side routing
- **react-spinners** – Loading spinners (fallback for deprecated library)
- **react-icons** – Icon library
- **reactjs-popup** – For popup-based appointment forms

---

## 🚀 Improvements with More Time

If given more time, I would implement the following features:
- Add **more advanced filters** (e.g., specialty, rating, availability time ranges)
- Use **Local Storage** to persist form data and filter selections
- Implement **Login/Logout authentication**
- Expand the **doctors dataset** (currently using 30) with more entries
- Add **admin panel** to manage doctors and appointments
- Implement **pagination or infinite scroll** for improved scalability

> ✅ *Note:* A **city filter is already implemented** and working in the current version.

---

## 🧠 Challenges Faced & Solutions

### 🔧 Dependency Issues
Some libraries (like `react-loader-spinner`) were incompatible with the latest React version. To overcome this, I switched to **`react-spinners`**, which is well-maintained and easy to integrate.

### 🔄 Routing Updates
The older `<Switch>` component is deprecated in `react-router-dom`. I updated the codebase to use **`<Routes>` and `<Route>`**, following v6+ syntax.

### 🗃️ Data Insertion into SQLite3
Initially, I used multiple `INSERT` statements manually, which was time-consuming. Later, I learned and switched to the **`.read` command** in the terminal to batch-load doctor data efficiently into the database.

---

## 📁 Project Structure (Optional Section)

```
backend/
├── server.js
├── routes/
└── data/doctors.db

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── App.jsx
└── public/
```

---

## 💬 Feedback

Feel free to raise an issue or submit a pull request if you find any improvements or bugs.

---

## 📜 License

This project is for learning and demonstration purposes.
