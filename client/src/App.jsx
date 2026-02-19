import HomePage from "./pages/HomePage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import BrowseCatalog from "./pages/BrowseCatalog.jsx";
import BookDetail from "./pages/BookDetail.jsx";
import MyBorrowings from "./pages/MyBorrowings.jsx";
import ReadingListPage from "./pages/ReadingListPage.jsx";
import AddBook from "./pages/AddBook.jsx";
import ManageBooks from "./pages/ManageBooks.jsx";
import PendingRequests from "./pages/PendingRequests.jsx";
import ProcessReturns from "./pages/ProcessReturns.jsx";
import OverdueBooks from "./pages/OverdueBooks.jsx";
import ViewMembers from "./pages/ViewMembers.jsx";
import { useAuthStore } from "./store/useAuthStore.js";
import Navbar from "./components/Navbar.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";
import { useThemeStore } from "./store/useThemeStore";

const App = () => {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();
  const { theme } = useThemeStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser)
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );

  const isLibrarian = authUser?.role === "librarian" || authUser?.role === "admin";
  const isStudent = authUser?.role === "student";

  return (
    <div data-theme={theme}>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={authUser ? <HomePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/signup"
          element={!authUser ? <SignUpPage /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
        <Route path="/settings" element={<SettingsPage />} />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />

        {/* Shared routes (all authenticated users) */}
        <Route
          path="/browse"
          element={authUser ? <BrowseCatalog /> : <Navigate to="/login" />}
        />
        <Route
          path="/books/:id"
          element={authUser ? <BookDetail /> : <Navigate to="/login" />}
        />

        {/* Student routes */}
        <Route
          path="/my-borrowings"
          element={authUser ? <MyBorrowings /> : <Navigate to="/login" />}
        />
        <Route
          path="/reading-list"
          element={
            authUser && isStudent ? (
              <ReadingListPage />
            ) : (
              <Navigate to={authUser ? "/" : "/login"} />
            )
          }
        />

        {/* Librarian/Admin routes */}
        <Route
          path="/add-book"
          element={
            isLibrarian ? <AddBook /> : <Navigate to={authUser ? "/" : "/login"} />
          }
        />
        <Route
          path="/manage-books"
          element={
            isLibrarian ? (
              <ManageBooks />
            ) : (
              <Navigate to={authUser ? "/" : "/login"} />
            )
          }
        />
        <Route
          path="/pending-requests"
          element={
            isLibrarian ? (
              <PendingRequests />
            ) : (
              <Navigate to={authUser ? "/" : "/login"} />
            )
          }
        />
        <Route
          path="/process-returns"
          element={
            isLibrarian ? (
              <ProcessReturns />
            ) : (
              <Navigate to={authUser ? "/" : "/login"} />
            )
          }
        />
        <Route
          path="/overdue"
          element={
            isLibrarian ? (
              <OverdueBooks />
            ) : (
              <Navigate to={authUser ? "/" : "/login"} />
            )
          }
        />
        <Route
          path="/members"
          element={
            isLibrarian ? (
              <ViewMembers />
            ) : (
              <Navigate to={authUser ? "/" : "/login"} />
            )
          }
        />
      </Routes>

      <Toaster />
    </div>
  );
};

export default App;
