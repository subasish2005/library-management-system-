import { useEffect } from "react";
import { BookOpen, Clock, Search, Star, ArrowRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useBorrowingStore } from "../store/useBorrowingStore";

const StudentHome = ({ authUser }) => {
  const { myStats, dueSoonBooks, getMyStats, getDueSoon } = useBorrowingStore();

  useEffect(() => {
    getMyStats();
    getDueSoon();
  }, [getMyStats, getDueSoon]);

  const quickActions = [
    { to: "/browse", icon: Search, label: "Browse Catalog", desc: "Search & explore books", color: "primary" },
    { to: "/my-borrowings", icon: BookOpen, label: "My Borrowings", desc: "Currently borrowed books", color: "secondary" },
    { to: "/reading-list", icon: Star, label: "Reading List", desc: "Saved books & wishlist", color: "warning" },
  ];

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="container mx-auto px-4 lg:px-6 py-8 page-container">
        {/* Hero Welcome */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10 border border-base-200/80 p-8 lg:p-10 mb-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative z-10">
            <p className="text-sm font-medium text-primary mb-1">Welcome back</p>
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
              {authUser?.fullName}
            </h1>
            <p className="text-base-content/50 max-w-lg">
              Browse books, track your borrowings, and manage your reading list.
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Borrowed", value: myStats.borrowed, color: "text-primary", icon: BookOpen },
            { label: "Overdue", value: myStats.overdue, color: "text-error", icon: Clock },
            { label: "Total Read", value: myStats.totalRead, color: "text-secondary", icon: TrendingUp },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="bg-base-100 rounded-2xl border border-base-200/80 p-5 hover-lift animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-base-content/40 uppercase tracking-wider">{stat.label}</span>
                <stat.icon className={`w-4 h-4 ${stat.color} opacity-50`} />
              </div>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {quickActions.map((action, i) => (
            <Link
              key={action.to}
              to={action.to}
              className="group bg-base-100 rounded-2xl border border-base-200/80 p-6 hover-lift animate-fade-in-up flex items-start gap-4"
              style={{ animationDelay: `${(i + 3) * 0.1}s` }}
            >
              <div className={`w-11 h-11 rounded-xl bg-${action.color}/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className={`w-5 h-5 text-${action.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm mb-0.5">{action.label}</h3>
                <p className="text-xs text-base-content/45">{action.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-base-content/20 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 mt-1" />
            </Link>
          ))}
        </div>

        {/* Due Soon */}
        {dueSoonBooks.length > 0 && (
          <div className="bg-base-100 rounded-2xl border border-base-200/80 p-6 mb-8 animate-fade-in-up">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
                <Clock className="w-4 h-4 text-warning" />
              </div>
              <h2 className="font-semibold">Due Soon</h2>
              <span className="text-xs bg-warning/10 text-warning px-2 py-0.5 rounded-full font-medium">
                {dueSoonBooks.length}
              </span>
            </div>
            <div className="space-y-2">
              {dueSoonBooks.map((b) => (
                <div
                  key={b._id}
                  className="flex items-center justify-between p-3 bg-base-200/50 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-sm">{b.bookId?.title}</p>
                    <p className="text-xs text-base-content/45">{b.bookId?.author}</p>
                  </div>
                  <div className="text-xs text-warning font-semibold bg-warning/10 px-2.5 py-1 rounded-lg">
                    {new Date(b.dueDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Due Soon empty state */}
        {dueSoonBooks.length === 0 && (
          <div className="bg-base-100 rounded-2xl border border-base-200/80 p-6 mb-8 animate-fade-in-up">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                <Clock className="w-4 h-4 text-success" />
              </div>
              <div>
                <p className="font-medium text-sm">All clear!</p>
                <p className="text-xs text-base-content/45">No books due within the next 3 days</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentHome;
