# 📚 Library Management System

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application for managing university library operations. Features role-based access for **Students**, **Librarians**, and **Admins** with a modern, minimalistic UI.

---

## ✨ Features

### 🎓 Students
- Browse and search the book catalog
- View detailed book information
- Request to borrow books
- Track borrowing history and due dates
- Maintain a personal reading list
- Update profile and avatar

### 📖 Librarians
- Add, edit, and delete books from the catalog
- Approve or reject borrowing requests
- Process book returns
- Monitor overdue borrowings and fines
- View all registered members
- Dashboard with library statistics

### 🛡️ Admins
- Full librarian capabilities
- System-wide management controls
- Member management and oversight
- Comprehensive admin dashboard

### 🎨 General
- 30+ theme options (powered by DaisyUI)
- Responsive design for all screen sizes
- Glass-morphism UI with smooth animations
- JWT-based authentication with secure cookies
- Profile picture upload

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 7** | Build tool & dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **DaisyUI 5** | Component library & themes |
| **Zustand 5** | State management |
| **React Router 7** | Client-side routing |
| **Axios** | HTTP client |
| **Lucide React** | Icon library |
| **React Hot Toast** | Toast notifications |

### Backend
| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express 4** | Web framework |
| **MongoDB** | NoSQL database |
| **Mongoose 8** | ODM for MongoDB |
| **JWT** | Authentication tokens |
| **bcrypt.js** | Password hashing |
| **cookie-parser** | Cookie handling |
| **CORS** | Cross-origin support |

---

## 📁 Project Structure

```
library-management-system/
├── package.json                # Root scripts (build & start)
├── client/                     # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Navbar, AuthImagePattern
│   │   ├── constants/          # Theme list
│   │   ├── lib/                # Axios instance, utilities
│   │   ├── pages/              # All page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignUpPage.jsx
│   │   │   ├── BrowseCatalog.jsx
│   │   │   ├── BookDetail.jsx
│   │   │   ├── MyBorrowings.jsx
│   │   │   ├── ReadingListPage.jsx
│   │   │   ├── AddBook.jsx
│   │   │   ├── ManageBooks.jsx
│   │   │   ├── PendingRequests.jsx
│   │   │   ├── ProcessReturns.jsx
│   │   │   ├── OverdueBooks.jsx
│   │   │   ├── ViewMembers.jsx
│   │   │   ├── SettingsPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── ...Home dashboards
│   │   └── store/              # Zustand stores
│   │       ├── useAuthStore.js
│   │       ├── useBookStore.js
│   │       ├── useBorrowingStore.js
│   │       ├── useMemberStore.js
│   │       ├── useReadingListStore.js
│   │       └── useThemeStore.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── server/                     # Express backend
    ├── src/
    │   ├── index.js            # Entry point
    │   ├── controllers/        # Route handlers
    │   │   ├── auth.controller.js
    │   │   ├── book.controller.js
    │   │   ├── borrowing.controller.js
    │   │   └── readingList.controller.js
    │   ├── models/             # Mongoose schemas
    │   │   ├── user.model.js
    │   │   ├── book.model.js
    │   │   ├── borrowing.model.js
    │   │   └── readingList.model.js
    │   ├── routes/             # API routes
    │   │   ├── auth.route.js
    │   │   ├── book.route.js
    │   │   ├── borrowing.route.js
    │   │   └── readingList.route.js
    │   ├── middlewares/        # Auth middleware
    │   └── lib/                # DB connection, utils
    ├── .env
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local instance or MongoDB Atlas)
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/subasish2005/library-management-system-.git
cd library-management-system-
```

### 2. Setup Environment Variables

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Install Dependencies & Run

#### Development (run client and server separately)

```bash
# Install and start the backend
cd server
npm install
npm run dev

# In a new terminal — install and start the frontend
cd client
npm install
npm run dev
```

The client runs on `http://localhost:5173` and the server on `http://localhost:5000`.

#### Production Build

From the root directory:

```bash
npm run build
npm start
```

This installs all dependencies, builds the React frontend, and serves everything from the Express server.

---

## 🔌 API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/signup` | Public | Register a new user |
| POST | `/login` | Public | Log in with email/username |
| POST | `/logout` | Public | Log out and clear cookie |
| GET | `/check` | Protected | Check auth status |
| PATCH | `/update` | Protected | Update profile picture |
| DELETE | `/delete` | Protected | Delete account |
| GET | `/members` | Librarian/Admin | Get all members |

### Books (`/api/books`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Protected | Get all books (with search/filter) |
| GET | `/:id` | Protected | Get book by ID |
| POST | `/` | Librarian/Admin | Add a new book |
| PUT | `/:id` | Librarian/Admin | Update a book |
| DELETE | `/:id` | Librarian/Admin | Delete a book |

### Borrowings (`/api/borrowings`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/request/:bookId` | Student | Request to borrow a book |
| GET | `/my` | Protected | Get user's borrowings |
| GET | `/my/stats` | Protected | Get user's borrowing stats |
| GET | `/my/due-soon` | Protected | Get books due soon |
| GET | `/all` | Librarian/Admin | Get all borrowings |
| GET | `/pending` | Librarian/Admin | Get pending requests |
| GET | `/overdue` | Librarian/Admin | Get overdue borrowings |
| GET | `/stats` | Librarian/Admin | Get library statistics |
| PATCH | `/approve/:id` | Librarian/Admin | Approve a borrow request |
| PATCH | `/reject/:id` | Librarian/Admin | Reject a borrow request |
| PATCH | `/return/:id` | Librarian/Admin | Process a book return |

### Reading List (`/api/readinglist`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Protected | Get user's reading list |
| POST | `/:bookId` | Protected | Add book to reading list |
| DELETE | `/:bookId` | Protected | Remove book from reading list |

---

## 🗃️ Database Models

### User
- `fullName`, `username`, `email`, `password` (hashed)
- `role` — `student` | `librarian` | `admin`
- `profilePic` (base64)

### Book
- `title`, `author`, `isbn`, `genre`, `description`
- `coverImage`, `publisher`, `publishedYear`
- `totalCopies`, `availableCopies`

### Borrowing
- References `User` and `Book`
- `status` — `requested` | `approved` | `returned` | `overdue` | `rejected`
- `borrowDate`, `dueDate`, `returnDate`, `fine`
- `issuedBy` (librarian who approved)

### ReadingList
- References `User` and `Book`
- Unique compound index on `(userId, bookId)`

---

## 🎨 Theming

The app supports **30+ themes** via DaisyUI. Switch themes from the Settings page — your preference is persisted in local storage.

---

## 📄 License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).
