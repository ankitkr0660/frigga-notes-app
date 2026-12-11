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
```

---

## Setup & Installation Guide

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas account and connection URI

### 1. Clone the Repository
```bash
git clone [https://github.com/ankitkr0660/frigga-notes-app.git](https://github.com/ankitkr0660/frigga-notes-app.git)
cd frigga-notes-app
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend` folder and add your MongoDB URI:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```
Start the backend server:
```bash
node server.js
```
The backend will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser to use the application.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/notes` | Fetch all notes sorted by latest |
| `POST` | `/api/notes` | Create a new note |
| `PUT` | `/api/notes/:id` | Update an existing note by ID |
| `DELETE` | `/api/notes/:id` | Delete a note by ID |

---

## AI-Assisted Development Log (Frigga CodeZero)

During development, the **Frigga CodeZero** VS Code extension was used for architectural review, validation analysis, and production readiness checks:

1. **Backend Architecture & Mongoose CRUD Analysis:**
   - *Prompt:* Analyzed `backend/server.js` to verify how Express routes interact with the Mongoose `Note` model.
   - *Outcome:* Confirmed clean separation of REST endpoints (`GET`, `POST`, `PUT`, `DELETE`), proper HTTP status codes (`200`, `201`, `400`, `404`, `500`), and descending timestamp sorting.

2. **Input Validation & Error Handling Review:**
   - *Prompt:* Evaluated edge cases for empty payloads and invalid MongoDB ObjectIds in `PUT` and `DELETE` routes.
   - *Outcome:* Verified frontend trimming checks (`!title.trim() || !content.trim()`) alongside backend schema validation and `CastError` handling.

3. **Frontend State & Filtering Optimization:**
   - *Prompt:* Reviewed `frontend/src/App.jsx` state hooks (`useState`, `useEffect`) for API lifecycle and search/category filtering.
   - *Outcome:* Verified single initial API fetch with reactive client-side filtering for instant search responsiveness without redundant network requests.

4. **Production Deployment Checklist:**
   - *Prompt:* Identified key production edge cases before deployment.
   - *Outcome:* Documented environment variable protection via `.gitignore`, strict HTTP status verification, input sanitization, and graceful UI loading/error fallback states.
