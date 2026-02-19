import { useAuthStore } from "../store/useAuthStore";
import StudentHome from "./StudentHome";
import LibrarianHome from "./LibrarianHome";
import AdminHome from "./AdminHome";

const HomePage = () => {
  const { authUser } = useAuthStore();

  if (authUser?.role === "admin") return <AdminHome authUser={authUser} />;
  if (authUser?.role === "librarian") return <LibrarianHome authUser={authUser} />;
  return <StudentHome authUser={authUser} />;
};

export default HomePage;
