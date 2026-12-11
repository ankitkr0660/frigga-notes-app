# Smart Notes Manager (Full-Stack MERN Application)

A full-stack note management web application built using the **MERN Stack** (MongoDB, Express.js, React.js, and Node.js) as part of the **Frigga Cloud Labs Software Developer Intern** coding assignment. The project was developed and reviewed with the assistance of the **Frigga CodeZero AI** extension in VS Code.

---

## Features
- **Create, Read, Update, and Delete (CRUD):** Full lifecycle management for notes stored in MongoDB Atlas.
- **Category Organization:** Classify notes into `General`, `Work`, `Study`, or `Personal`.
- **Real-Time Search & Filtering:** Instant client-side search by title/content and category-based filtering.
- **Input Validation & Error Handling:** Prevents empty submissions and handles server/network errors gracefully.
- **Responsive UI:** Clean, card-based layout built with React and custom CSS.

---

## Tech Stack
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js, CORS, Dotenv
- **Database:** MongoDB Atlas, Mongoose ODM
- **AI Developer Tool:** Frigga CodeZero (VS Code Extension via OpenRouter)

---

## Project Structure
```text
frigga-notes-app/
├── backend/
│   ├── Note.js           # Mongoose schema and model for notes
│   ├── server.js         # Express server and REST API endpoints
│   ├── package.json
│   └── .env              # Environment variables (excluded from Git)
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # Main React component (CRUD, search, filter)
│   │   ├── App.css       # Application styling
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md