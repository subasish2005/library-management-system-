import { useEffect } from "react";
import { useBorrowingStore } from "../store/useBorrowingStore";
import { RotateCcw, Loader, BookOpen, ArrowRightLeft } from "lucide-react";

const ProcessReturns = () => {
  const { allBorrowings, isLoading, getAllBorrowings, processReturn } =
    useBorrowingStore();

  useEffect(() => {
    getAllBorrowings("approved");
  }, [getAllBorrowings]);

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  // Include both approved and overdue books that haven't been returned
  const activeLoans = allBorrowings.filter(
    (b) => b.status === "approved" || b.status === "overdue"
  );

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto max-w-6xl px-4 py-10">
        {/* ── Header ── */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10">
            <RotateCcw className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Process Returns</h1>
            <p className="text-sm text-base-content/45 mt-0.5">
              Review and process active book returns
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-24">
            <Loader className="w-7 h-7 animate-spin text-base-content/30" />
          </div>
        ) : activeLoans.length === 0 ? (
          <div className="animate-fade-in-up flex flex-col items-center justify-center py-24 text-center">
            <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-base-200/80 mb-5">
              <ArrowRightLeft className="w-9 h-9 text-base-content/20" />
            </div>
            <h3 className="text-lg font-semibold text-base-content/70 mb-1">
              No active loans
            </h3>
            <p className="text-sm text-base-content/45 max-w-xs">
              All borrowed books have been returned. New loans will appear here once approved.
            </p>
          </div>
        ) : (
          <div className="animate-fade-in-up rounded-2xl border border-base-200/80 bg-base-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="border-b border-base-200/80">
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30 py-3">
                      Book
                    </th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30 py-3">
                      Borrower
                    </th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30 py-3">
                      Borrow Date
                    </th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30 py-3">
                      Due Date
                    </th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30 py-3">
                      Status
                    </th>
                    <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30 py-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-base-200/80">
                  {activeLoans.map((b) => (
                    <tr
                      key={b._id}
                      className={`transition-colors hover:bg-base-200/30 ${
                        isOverdue(b.dueDate) ? "bg-error/5" : ""
                      }`}
                    >
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-base-200/60 flex items-center justify-center overflow-hidden shrink-0">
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
                            <div className="font-medium text-sm truncate">
                              {b.bookId?.title || "Unknown"}
                            </div>
                            <div className="text-xs text-base-content/45 truncate">
                              {b.bookId?.author}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5">
                        <div>
                          <div className="font-medium text-sm">
                            {b.userId?.fullName || "Unknown"}
                          </div>
                          <div className="text-xs text-base-content/45">
                            @{b.userId?.username}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 text-sm text-base-content/70">
                        {formatDate(b.borrowDate)}
                      </td>
                      <td className="py-3.5 text-sm">
                        <span
                          className={
                            isOverdue(b.dueDate)
                              ? "text-error font-semibold"
                              : "text-base-content/70"
                          }
                        >
                          {formatDate(b.dueDate)}
                        </span>
                      </td>
                      <td className="py-3.5">
                        {isOverdue(b.dueDate) ? (
                          <span className="inline-flex items-center rounded-lg text-xs font-medium px-2 py-0.5 bg-error/10 text-error">
                            Overdue
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-lg text-xs font-medium px-2 py-0.5 bg-info/10 text-info">
                            Active
                          </span>
                        )}
                      </td>
                      <td className="py-3.5">
                        <button
                          className="btn btn-primary btn-sm rounded-xl gap-1.5"
                          onClick={() => processReturn(b._id)}
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Return
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProcessReturns;
