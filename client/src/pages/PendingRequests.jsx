import { useEffect } from "react";
import { useBorrowingStore } from "../store/useBorrowingStore";
import { CheckCircle, XCircle, Loader, Clock, BookOpen, Inbox, User, Calendar } from "lucide-react";

const PendingRequests = () => {
  const { pendingRequests, isLoading, getPendingRequests, approveRequest, rejectRequest } =
    useBorrowingStore();

  useEffect(() => {
    getPendingRequests();
  }, [getPendingRequests]);

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="container mx-auto px-4 py-8 page-container">
        {/* Page Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
            <Clock className="w-6 h-6 text-warning" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight">Pending Requests</h1>
              <span className="text-xs bg-warning/10 text-warning px-2 py-0.5 rounded-full font-medium">
                {pendingRequests.length}
              </span>
            </div>
            <p className="text-sm text-base-content/45 mt-0.5">Review and manage borrow requests</p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader className="w-7 h-7 animate-spin text-warning" />
            <p className="text-sm text-base-content/45">Loading requests...</p>
          </div>
        ) : pendingRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
            <div className="w-20 h-20 rounded-2xl bg-success/10 flex items-center justify-center">
              <Inbox className="w-10 h-10 text-success/40" />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-base-content/70">All caught up!</p>
              <p className="text-sm text-base-content/45 mt-1">
                No pending requests to review right now
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-3">
            {pendingRequests.map((req, index) => (
              <div
                key={req._id}
                className="rounded-2xl border border-base-200/80 bg-base-100 p-5 hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Book Info */}
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <div className="w-11 h-14 rounded-lg bg-base-200/60 flex items-center justify-center overflow-hidden shrink-0">
                      {req.bookId?.coverImage ? (
                        <img
                          src={req.bookId.coverImage}
                          alt={req.bookId?.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <BookOpen className="w-5 h-5 text-base-content/20" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm truncate">
                        {req.bookId?.title || "Unknown Book"}
                      </h3>
                      <p className="text-xs text-base-content/55 mt-0.5">
                        {req.bookId?.author}
                      </p>
                      <p className="text-xs text-base-content/45 mt-0.5">
                        Available: {req.bookId?.availableCopies ?? "?"}
                      </p>
                    </div>
                  </div>

                  {/* Requester Info */}
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-base-200/60 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-base-content/30" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">
                        {req.userId?.fullName || "Unknown User"}
                      </p>
                      <p className="text-xs text-base-content/45">
                        @{req.userId?.username}
                      </p>
                      <p className="text-xs text-base-content/45 truncate">
                        {req.userId?.email}
                      </p>
                    </div>
                  </div>

                  {/* Request Date */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-base-content/30" />
                    <span className="text-xs text-base-content/45">
                      {formatDate(req.createdAt)}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      className="btn btn-sm rounded-xl bg-success/10 text-success hover:bg-success hover:text-success-content border-0"
                      onClick={() => approveRequest(req._id)}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      className="btn btn-sm rounded-xl bg-error/10 text-error hover:bg-error hover:text-error-content border-0"
                      onClick={() => rejectRequest(req._id)}
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingRequests;
