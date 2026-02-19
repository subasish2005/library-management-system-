import { useAuthStore } from "../store/useAuthStore";
import {
  LogOut,
  Library,
  Settings,
  User,
  Search,
  BookOpen,
  Star,
  BookPlus,
  CheckCircle,
  RotateCcw,
  AlertTriangle,
  Users,
  Menu,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isStudent = authUser?.role === "student";
  const isLibrarian =
    authUser?.role === "librarian" || authUser?.role === "admin";

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, icon: Icon, label }) => (
    <Link
      to={to}
      onClick={() => setMobileOpen(false)}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200
        ${
          isActive(to)
            ? "bg-primary/10 text-primary"
            : "text-base-content/60 hover:text-base-content hover:bg-base-200/60"
        }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </Link>
  );

  return (
    <header className="fixed w-full top-0 z-40 border-b border-base-200/80 bg-base-100/60 backdrop-blur-xl">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="size-9 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <Library className="w-5 h-5 text-primary-content" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Lib<span className="gradient-text">rary</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          {authUser && (
            <nav className="hidden lg:flex items-center gap-1">
              <NavLink to="/browse" icon={Search} label="Catalog" />
              {isStudent && (
                <>
                  <NavLink to="/my-borrowings" icon={BookOpen} label="Borrowings" />
                  <NavLink to="/reading-list" icon={Star} label="Reading List" />
                </>
              )}
              {isLibrarian && (
                <>
                  <NavLink to="/add-book" icon={BookPlus} label="Add Book" />
                  <NavLink to="/pending-requests" icon={CheckCircle} label="Requests" />
                  <NavLink to="/process-returns" icon={RotateCcw} label="Returns" />
                  <NavLink to="/overdue" icon={AlertTriangle} label="Overdue" />
                  <NavLink to="/members" icon={Users} label="Members" />
                </>
              )}
            </nav>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">
            <Link
              to="/settings"
              className={`p-2 rounded-lg transition-all duration-200 ${
                isActive("/settings")
                  ? "bg-primary/10 text-primary"
                  : "text-base-content/50 hover:text-base-content hover:bg-base-200/60"
              }`}
              title="Settings"
            >
              <Settings className="w-[18px] h-[18px]" />
            </Link>

            {authUser && (
              <>
                <Link
                  to="/profile"
                  className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive("/profile")
                      ? "bg-primary/10 text-primary"
                      : "text-base-content/60 hover:text-base-content hover:bg-base-200/60"
                  }`}
                >
                  <div className="size-6 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <span className="hidden md:inline max-w-24 truncate">
                    {authUser.fullName?.split(" ")[0]}
                  </span>
                </Link>

                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-base-content/50 hover:text-error hover:bg-error/10 transition-all duration-200"
                  title="Logout"
                >
                  <LogOut className="w-[18px] h-[18px]" />
                </button>

                <button
                  className="lg:hidden p-2 rounded-lg text-base-content/60 hover:bg-base-200/60 transition-colors"
                  onClick={() => setMobileOpen(!mobileOpen)}
                >
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && authUser && (
          <div className="lg:hidden border-t border-base-200/80 py-3 animate-fade-in">
            <div className="flex flex-col gap-1">
              <NavLink to="/browse" icon={Search} label="Browse Catalog" />
              {isStudent && (
                <>
                  <NavLink to="/my-borrowings" icon={BookOpen} label="My Borrowings" />
                  <NavLink to="/reading-list" icon={Star} label="Reading List" />
                </>
              )}
              {isLibrarian && (
                <>
                  <NavLink to="/add-book" icon={BookPlus} label="Add Book" />
                  <NavLink to="/pending-requests" icon={CheckCircle} label="Pending Requests" />
                  <NavLink to="/process-returns" icon={RotateCcw} label="Process Returns" />
                  <NavLink to="/overdue" icon={AlertTriangle} label="Overdue Books" />
                  <NavLink to="/members" icon={Users} label="Members" />
                </>
              )}
              <NavLink to="/profile" icon={User} label="Profile" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
