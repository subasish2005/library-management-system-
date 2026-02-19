import { useEffect } from "react";
import { BookOpen, Users, RotateCcw, BookPlus, AlertTriangle, CheckCircle, ArrowRight, Library } from "lucide-react";
import { Link } from "react-router-dom";
import { useBorrowingStore } from "../store/useBorrowingStore";

const LibrarianHome = ({ authUser }) => {
  const { librarianStats, getLibrarianStats } = useBorrowingStore();

  useEffect(() => {
    getLibrarianStats();
  }, [getLibrarianStats]);

  const actions = [
    { to: "/add-book", icon: BookPlus, label: "Add Book", desc: "Add to catalog", color: "primary" },
    { to: "/manage-books", icon: BookOpen, label: "Manage Books", desc: "Edit & delete", color: "secondary" },
    { to: "/pending-requests", icon: CheckCircle, label: "Requests", desc: "Approve or reject", color: "info" },
    { to: "/process-returns", icon: RotateCcw, label: "Returns", desc: "Process check‑ins", color: "accent" },
    { to: "/overdue", icon: AlertTriangle, label: "Overdue", desc: "Follow up", color: "warning" },
    { to: "/members", icon: Users, label: "Members", desc: "View members", color: "success" },
  ];

  const stats = [
    { label: "Total Books", value: librarianStats.totalBooks, color: "text-primary", icon: Library },
    { label: "Issued", value: librarianStats.issued, color: "text-secondary", icon: BookOpen },
    { label: "Overdue", value: librarianStats.overdue, color: "text-error", icon: AlertTriangle },
    { label: "Pending", value: librarianStats.pending, color: "text-warning", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="container mx-auto px-4 lg:px-6 py-8 page-container">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10 border border-base-200/80 p-8 lg:p-10 mb-8">
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative z-10 flex items-start justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                <Library className="w-3 h-3" />
                Librarian
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
                {authUser?.fullName}
              </h1>
              <p className="text-base-content/50 max-w-lg">
                Manage books, process borrowings, and oversee library operations.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-base-100 rounded-2xl border border-base-200/80 p-5 hover-lift animate-fade-in-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-base-content/40 uppercase tracking-wider">{stat.label}</span>
                <stat.icon className={`w-4 h-4 ${stat.color} opacity-40`} />
              </div>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="text-sm font-semibold text-base-content/40 uppercase tracking-wider mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {actions.map((action, i) => (
            <Link
              key={action.to}
              to={action.to}
              className="group bg-base-100 rounded-2xl border border-base-200/80 p-5 hover-lift animate-fade-in-up flex items-center gap-4"
              style={{ animationDelay: `${(i + 4) * 0.08}s` }}
            >
              <div className={`w-11 h-11 rounded-xl bg-${action.color}/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className={`w-5 h-5 text-${action.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm">{action.label}</h3>
                <p className="text-xs text-base-content/45">{action.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-base-content/15 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LibrarianHome;
