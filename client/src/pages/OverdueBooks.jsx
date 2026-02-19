import { useEffect } from "react";
import { useBorrowingStore } from "../store/useBorrowingStore";
import { AlertTriangle, Loader, BookOpen, RotateCcw, CheckCircle } from "lucide-react";

const OverdueBooks = () => {
  const { overdueBorrowings, isLoading, getOverdueBorrowings, processReturn } =
    useBorrowingStore();

  useEffect(() => {
    getOverdueBorrowings();
  }, [getOverdueBorrowings]);

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const daysOverdue = (dueDate) => {
    if (!dueDate) return 0;
    const diff = new Date() - new Date(dueDate);
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 animate-fade-in-up">
          <div className="p-3 rounded-xl bg-warning/10">
            <AlertTriangle className="w-6 h-6 text-warning" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Overdue Books</h1>
            <p className="text-sm text-base-content/45 mt-0.5">Track and resolve overdue borrowings</p>
          </div>
          <span className="text-xs bg-error/10 text-error px-2 py-0.5 rounded-full font-medium ml-auto">
            {overdueBorrowings.length} overdue
          </span>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader className="w-6 h-6 animate-spin text-base-content/30" />
          </div>
        ) : overdueBorrowings.length === 0 ? (
          <div className="text-center py-24 animate-fade-in-up">
            <div className="inline-flex p-4 rounded-2xl bg-success/10 mb-4">
              <CheckCircle className="w-10 h-10 text-success/60" />
            </div>
            <p className="text-base font-medium text-base-content/60">No overdue books</p>
            <p className="text-sm text-base-content/45 mt-1">All books are returned on time — great!</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-base-200/80 bg-base-100 animate-fade-in-up">
            <table className="table">
              <thead>
                <tr className="border-b border-base-200/80">
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Book</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Borrower</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Due Date</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Days Overdue</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Est. Fine</th>
                  <th className="text-xs uppercase tracking-wider text-base-content/45 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-200/80">
                {overdueBorrowings.map((b) => {
                  const days = daysOverdue(b.dueDate);
                  const fine = days * 5;
                  return (
                    <tr key={b._id} className="bg-error/5 hover:bg-error/10 transition-colors">
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-base-200/60 flex items-center justify-center overflow-hidden flex-shrink-0">
                            {b.bookId?.coverImage ? (
                              <img
                                src={b.bookId.coverImage}
                                alt={b.bookId?.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <BookOpen className="w-4 h-4 text-base-content/25" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-sm truncate">
                              {b.bookId?.title || "Unknown"}
                            </div>
                            <div className="text-xs text-base-content/45">
                              {b.bookId?.author}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="font-medium text-sm">
                            {b.userId?.fullName || "Unknown"}
                          </div>
                          <div className="text-xs text-base-content/45">
                            {b.userId?.email}
                          </div>
                        </div>
                      </td>
                      <td className="text-sm text-error/80 font-medium">
                        {formatDate(b.dueDate)}
                      </td>
                      <td>
                        <span className="text-error font-bold text-sm">{days} days</span>
                      </td>
                      <td>
                        <span className="rounded-lg bg-error/10 text-error text-xs font-semibold px-2 py-0.5">
                          ₹{fine}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm rounded-xl gap-1.5"
                          onClick={() => processReturn(b._id)}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Return
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default OverdueBooks;
