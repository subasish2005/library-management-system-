import { useEffect, useState } from "react";
import { useBorrowingStore } from "../store/useBorrowingStore";
import { BookOpen, Loader, Clock, CheckCircle, XCircle, AlertTriangle, LibraryBig } from "lucide-react";

const statusColors = {
  requested: "bg-warning/15 text-warning",
  approved: "bg-info/15 text-info",
  returned: "bg-success/15 text-success",
  overdue: "bg-error/15 text-error",
  rejected: "bg-base-content/10 text-base-content/60",
};

const statusIcons = {
  requested: Clock,
  approved: BookOpen,
  returned: CheckCircle,
  overdue: AlertTriangle,
  rejected: XCircle,
};

const MyBorrowings = () => {
  const { myBorrowings, isLoading, getMyBorrowings } = useBorrowingStore();
  const [filter, setFilter] = useState("");

  useEffect(() => {
    getMyBorrowings(filter || undefined);
  }, [filter, getMyBorrowings]);

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto px-4 py-8 max-w-6xl">

        {/* Page title */}
        <div className="flex items-center gap-3 mb-8 animate-fade-in-up">
          <div className="p-2.5 rounded-xl bg-primary/10">
            <LibraryBig className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Borrowings</h1>
            <p className="text-sm text-base-content/45">Track your borrowed books and history</p>
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-6 animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
          {["", "requested", "approved", "returned", "overdue", "rejected"].map(
            (status) => (
              <button
                key={status}
                className={`px-4 py-1.5 rounded-xl text-sm transition-all duration-200 ${
                  filter === status
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-base-content/50 hover:bg-base-200/60"
                }`}
                onClick={() => setFilter(status)}
              >
                {status === "" ? "All" : status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            )
          )}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-24">
            <Loader className="w-7 h-7 animate-spin text-primary/60" />
          </div>
        ) : myBorrowings.length === 0 ? (
          <div className="animate-fade-in-up text-center py-24 rounded-2xl border border-base-200/80 bg-base-100">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-base-200/60 flex items-center justify-center mb-5">
              <BookOpen className="w-7 h-7 text-base-content/25" />
            </div>
            <p className="text-base font-medium text-base-content/60 mb-1">
              No borrowings found
            </p>
            <p className="text-sm text-base-content/45">
              {filter ? `No ${filter} borrowings to show` : "You haven't borrowed any books yet"}
            </p>
          </div>
        ) : (
          <div
            className="animate-fade-in-up rounded-2xl border border-base-200/80 bg-base-100 overflow-hidden"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="border-b border-base-200/80">
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-100">Book</th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-100">Status</th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-100">Borrow Date</th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-100">Due Date</th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-100">Return Date</th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-100">Fine</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-base-200/80">
                  {myBorrowings.map((b) => {
                    const StatusIcon = statusIcons[b.status] || Clock;
                    return (
                      <tr key={b._id} className="hover:bg-base-200/30 transition-colors duration-150">
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar">
                              <div className="w-11 h-11 rounded-xl bg-base-200/60 flex items-center justify-center overflow-hidden">
                                {b.bookId?.coverImage ? (
                                  <img
                                    src={b.bookId.coverImage}
                                    alt={b.bookId?.title}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <BookOpen className="w-5 h-5 text-base-content/20" />
                                )}
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-sm">
                                {b.bookId?.title || "Unknown Book"}
                              </div>
                              <div className="text-xs text-base-content/45 mt-0.5">
                                {b.bookId?.author}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg text-xs font-medium px-2 py-0.5 ${
                              statusColors[b.status] || "bg-base-200 text-base-content/60"
                            }`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                          </span>
                        </td>
                        <td className="text-sm text-base-content/70">{formatDate(b.borrowDate)}</td>
                        <td className="text-sm text-base-content/70">{formatDate(b.dueDate)}</td>
                        <td className="text-sm text-base-content/70">{formatDate(b.returnDate)}</td>
                        <td>
                          {b.fine > 0 ? (
                            <span className="text-error text-sm font-semibold">
                              ₹{b.fine}
                            </span>
                          ) : (
                            <span className="text-base-content/45 text-sm">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBorrowings;
