import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useBookStore } from "../store/useBookStore";
import { useReadingListStore } from "../store/useReadingListStore";
import { useBorrowingStore } from "../store/useBorrowingStore";
import { useAuthStore } from "../store/useAuthStore";
import {
  BookOpen,
  ArrowLeft,
  Star,
  StarOff,
  Loader,
  Calendar,
  User,
  Hash,
  Layers,
} from "lucide-react";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedBook, isLoading, getBookById, clearSelectedBook } =
    useBookStore();
  const { readingList, getReadingList, addToReadingList, removeFromReadingList } =
    useReadingListStore();
  const { requestBorrow } = useBorrowingStore();
  const { authUser } = useAuthStore();

  useEffect(() => {
    getBookById(id);
    getReadingList();
    return () => clearSelectedBook();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const isInList = readingList.some(
    (item) => item.bookId?._id === id || item.bookId === id
  );

  const toggleReadingList = async () => {
    if (isInList) {
      await removeFromReadingList(id);
    } else {
      await addToReadingList(id);
    }
  };

  const handleBorrow = async () => {
    const result = await requestBorrow(id);
    if (result) {
      navigate("/my-borrowings");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base-200/50 pt-20 flex items-center justify-center">
        <Loader className="w-7 h-7 animate-spin text-primary" />
      </div>
    );
  }

  if (!selectedBook) {
    return (
      <div className="min-h-screen bg-base-200/50 pt-20">
        <div className="container mx-auto px-4 py-16 text-center page-container">
          <div className="bg-base-100 rounded-2xl border border-base-200/80 p-12 max-w-md mx-auto">
            <BookOpen className="w-14 h-14 mx-auto text-base-content/15 mb-5" />
            <p className="text-base text-base-content/45 mb-6">
              Book not found
            </p>
            <Link
              to="/browse"
              className="btn btn-primary rounded-xl shadow-md shadow-primary/20"
            >
              Back to Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const book = selectedBook;

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="container mx-auto px-4 py-8 page-container max-w-5xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="btn btn-ghost btn-sm rounded-xl gap-1.5 mb-8 text-base-content/60 hover:text-base-content"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="animate-fade-in-up">
          <div className="bg-base-100 rounded-2xl border border-base-200/80 overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              {/* Cover Image */}
              <div className="lg:w-[340px] shrink-0">
                <div className="h-72 lg:h-full overflow-hidden rounded-2xl m-4 lg:m-5 lg:mr-0 bg-base-200/60">
                  {book.coverImage ? (
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center min-h-[280px]">
                      <BookOpen className="w-20 h-20 text-base-content/10" />
                    </div>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="flex-1 p-6 lg:p-8 lg:pl-7">
                {/* Title & Author */}
                <div className="mb-5">
                  <h1 className="text-2xl lg:text-3xl font-bold tracking-tight mb-1.5">
                    {book.title}
                  </h1>
                  <p className="text-base text-base-content/45">
                    by {book.author}
                  </p>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {book.genre && (
                    <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-lg">
                      {book.genre}
                    </span>
                  )}
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-lg ${
                      book.availableCopies > 0
                        ? "bg-success/10 text-success"
                        : "bg-error/10 text-error"
                    }`}
                  >
                    {book.availableCopies > 0
                      ? `${book.availableCopies} of ${book.totalCopies} available`
                      : "All copies borrowed"}
                  </span>
                </div>

                {/* Description */}
                {book.description && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-base-content/70 uppercase tracking-wider mb-2">
                      Description
                    </h3>
                    <p className="text-sm text-base-content/60 leading-relaxed">
                      {book.description}
                    </p>
                  </div>
                )}

                {/* Metadata */}
                <div className="bg-base-200/40 rounded-xl p-4 mb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {book.isbn && (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-base-100 flex items-center justify-center shrink-0">
                          <Hash className="w-3.5 h-3.5 text-base-content/45" />
                        </div>
                        <div>
                          <p className="text-[11px] text-base-content/40 uppercase tracking-wider font-medium">
                            ISBN
                          </p>
                          <p className="text-sm font-medium">{book.isbn}</p>
                        </div>
                      </div>
                    )}
                    {book.publisher && (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-base-100 flex items-center justify-center shrink-0">
                          <Layers className="w-3.5 h-3.5 text-base-content/45" />
                        </div>
                        <div>
                          <p className="text-[11px] text-base-content/40 uppercase tracking-wider font-medium">
                            Publisher
                          </p>
                          <p className="text-sm font-medium">
                            {book.publisher}
                          </p>
                        </div>
                      </div>
                    )}
                    {book.publishedYear && (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-base-100 flex items-center justify-center shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-base-content/45" />
                        </div>
                        <div>
                          <p className="text-[11px] text-base-content/40 uppercase tracking-wider font-medium">
                            Year
                          </p>
                          <p className="text-sm font-medium">
                            {book.publishedYear}
                          </p>
                        </div>
                      </div>
                    )}
                    {book.addedBy && (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-base-100 flex items-center justify-center shrink-0">
                          <User className="w-3.5 h-3.5 text-base-content/45" />
                        </div>
                        <div>
                          <p className="text-[11px] text-base-content/40 uppercase tracking-wider font-medium">
                            Added by
                          </p>
                          <p className="text-sm font-medium">
                            {book.addedBy.fullName || book.addedBy.username}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                {authUser?.role === "student" && (
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      className="btn btn-primary rounded-xl shadow-md shadow-primary/20"
                      onClick={handleBorrow}
                      disabled={book.availableCopies <= 0}
                    >
                      <BookOpen className="w-4 h-4" />
                      {book.availableCopies > 0
                        ? "Request to Borrow"
                        : "Unavailable"}
                    </button>
                    <button
                      className="btn btn-ghost rounded-xl border border-base-200/80"
                      onClick={toggleReadingList}
                    >
                      {isInList ? (
                        <>
                          <Star className="w-4 h-4 fill-warning text-warning" />
                          In Reading List
                        </>
                      ) : (
                        <>
                          <StarOff className="w-4 h-4" />
                          Add to Reading List
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
