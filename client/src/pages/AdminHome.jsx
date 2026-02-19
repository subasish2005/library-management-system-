import {
  BookOpen,
  Users,
  ShieldCheck,
  BarChart3,
  Settings,
  UserPlus,
  Trash2,
  Database,
  Crown,
} from "lucide-react";

const AdminHome = ({ authUser }) => {
  const actions = [
    { icon: Users, label: "Manage Users", desc: "View, edit, or remove accounts", color: "primary" },
    { icon: ShieldCheck, label: "Manage Roles", desc: "Assign or change user roles", color: "secondary" },
    { icon: BookOpen, label: "Manage Books", desc: "Full CRUD on the catalog", color: "accent" },
    { icon: BarChart3, label: "Reports", desc: "Analytics & reports", color: "warning" },
    { icon: UserPlus, label: "Add Librarian", desc: "Register new staff", color: "success" },
    { icon: Trash2, label: "Remove Users", desc: "Delete or suspend accounts", color: "error" },
    { icon: Database, label: "System Data", desc: "Database overview", color: "info" },
    { icon: Settings, label: "Settings", desc: "Configure library policies", color: "neutral" },
  ];

  const stats = [
    { label: "Users", value: 0, color: "text-primary" },
    { label: "Students", value: 0, color: "text-secondary" },
    { label: "Librarians", value: 0, color: "text-accent" },
    { label: "Books", value: 0, color: "text-warning" },
    { label: "Active Loans", value: 0, color: "text-error" },
  ];

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="container mx-auto px-4 lg:px-6 py-8 page-container">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-error/8 via-base-100 to-primary/8 border border-base-200/80 p-8 lg:p-10 mb-8">
          <div className="absolute top-0 right-0 w-72 h-72 bg-error/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 bg-error/10 text-error text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
              <Crown className="w-3 h-3" />
              Administrator
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
              {authUser?.fullName}
            </h1>
            <p className="text-base-content/50 max-w-lg">
              Full system control — manage users, books, roles, and monitor overall operations.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-base-100 rounded-2xl border border-base-200/80 p-5 hover-lift animate-fade-in-up"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span className="text-xs font-medium text-base-content/40 uppercase tracking-wider">{stat.label}</span>
              <p className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Actions Grid */}
        <h2 className="text-sm font-semibold text-base-content/40 uppercase tracking-wider mb-3">System Controls</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action, i) => (
            <div
              key={action.label}
              className="group bg-base-100 rounded-2xl border border-base-200/80 p-5 hover-lift cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${(i + 5) * 0.06}s` }}
            >
              <div className={`w-10 h-10 rounded-xl bg-${action.color}/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className={`w-5 h-5 text-${action.color}`} />
              </div>
              <h3 className="font-semibold text-sm mb-0.5">{action.label}</h3>
              <p className="text-xs text-base-content/45">{action.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
