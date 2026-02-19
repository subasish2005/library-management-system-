import { useEffect } from "react";
import { useReadingListStore } from "../store/useReadingListStore";
import { useBorrowingStore } from "../store/useBorrowingStore";
import { Link } from "react-router-dom";
import { BookOpen, Trash2, Loader, Star } from "lucide-react";

const ReadingListPage = () => {
  const { readingList, isLoading, getReadingList, removeFromReadingList } =
    useReadingListStore();
  const { requestBorrow } = useBorrowingStore();

  useEffect(() => {
    getReadingList();
  }, [getReadingList]);

  const handleBorrow = async (bookId) => {
    await requestBorrow(bookId);
  };

  const handleRemove = async (bookId) => {
    await removeFromReadingList(bookId);
  };

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto px-4 py-10 max-w-7xl">
        {/* Page Header */}
        <div className="flex items-center gap-4 mb-10 animate-fade-in-up">
          <div className="p-3 rounded-xl bg-warning/10">
            <Star className="w-7 h-7 text-warning" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Reading List</h1>
            <p className="text-sm text-base-content/45 mt-0.5">
              Books you've saved for later
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : readingList.length === 0 ? (
          <div className="animate-fade-in-up flex justify-center py-16">
            <div className="rounded-2xl border border-base-200/80 bg-base-100 p-10 text-center max-w-sm">
              <div className="mx-auto mb-4 w-16 h-16 rounded-xl bg-base-200/50 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-base-content/20" />
              </div>
              <p className="text-base font-medium mb-1">No books yet</p>
              <p className="text-sm text-base-content/45 mb-6">
                Start building your reading list by browsing the catalog.
              </p>
              <Link to="/browse" className="btn btn-primary btn-sm rounded-xl px-6">
                Browse Catalog
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {readingList.map((item, index) => {
              const book = item.bookId;
              if (!book) return null;
              return (
                <div
                  key={item._id}
                  className={`group rounded-2xl border border-base-200/80 bg-base-100 overflow-hidden hover-lift animate-fade-in-up delay-${(index % 5) * 100 || "100"}`}
                >
                  {/* Cover */}
                  <figure className="relative h-48 bg-base-200/60 overflow-hidden">
                    {book.coverImage ? (
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center rounded-t-2xl">
                        <BookOpen className="w-12 h-12 text-base-content/10" />
                      </div>
                    )}
                    {/* Remove button */}
                    <button
                      className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-base-100/80 backdrop-blur-sm hover:bg-error/10 text-error/50 hover:text-error transition-colors"
                      onClick={() => handleRemove(book._id)}
                      title="Remove from reading list"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </figure>

                  {/* Card Body */}
                  <div className="p-4 space-y-2">
                    <Link
                      to={`/books/${book._id}`}
                      className="block font-semibold text-sm leading-snug hover:text-primary transition-colors line-clamp-1"
                    >
                      {book.title}
                    </Link>
                    <p className="text-xs text-base-content/45">{book.author}</p>

                    <div className="flex items-center gap-2 pt-0.5">
                      {book.genre && (
                        <span className="rounded-md bg-base-200/50 text-xs px-2 py-0.5 text-base-content/60">
                          {book.genre}
                        </span>
                      )}
                      <span
                        className={`ml-auto text-xs font-medium ${
                          book.availableCopies > 0
                            ? "text-success"
                            : "text-error/70"
                        }`}
                      >
                        {book.availableCopies > 0
                          ? `${book.availableCopies} available`
                          : "Unavailable"}
                      </span>
                    </div>

                    <button
                      className="btn btn-primary btn-sm rounded-xl w-full mt-2"
                      onClick={() => handleBorrow(book._id)}
                      disabled={book.availableCopies <= 0}
                    >
                      Borrow
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadingListPage;
