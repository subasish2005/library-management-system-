import { useEffect, useState } from "react";
import { useBookStore } from "../store/useBookStore";
import { useReadingListStore } from "../store/useReadingListStore";
import { useBorrowingStore } from "../store/useBorrowingStore";
import { useAuthStore } from "../store/useAuthStore";
import { Link } from "react-router-dom";
import {
  Search,
  BookOpen,
  Star,
  StarOff,
  Loader,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const BrowseCatalog = () => {
  const { books, isLoading, getBooks, total, page, totalPages } =
    useBookStore();
  const { readingList, getReadingList, addToReadingList, removeFromReadingList } =
    useReadingListStore();
  const { requestBorrow } = useBorrowingStore();
  const { authUser } = useAuthStore();

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    getBooks({ search, genre, page: currentPage });
    getReadingList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    getBooks({ search, genre, page: 1 });
  };

  const isInList = (bookId) =>
    readingList.some(
      (item) => item.bookId?._id === bookId || item.bookId === bookId
    );

  const toggleReadingList = async (bookId) => {
    if (isInList(bookId)) {
      await removeFromReadingList(bookId);
    } else {
      await addToReadingList(bookId);
    }
  };

  const handleBorrow = async (bookId) => {
    await requestBorrow(bookId);
  };

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto px-4 py-10 max-w-7xl">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-bold tracking-tight">Browse Catalog</h1>
          <p className="text-base-content/45 mt-1">
            Discover and borrow from our collection
          </p>
        </div>

        {/* Search & Filter */}
        <form
          onSubmit={handleSearch}
          className="animate-fade-in-up delay-100 rounded-2xl border border-base-200/80 bg-base-100 p-4 mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/45" />
              <input
                type="text"
                placeholder="Search by title, author, or ISBN..."
                className="input input-bordered w-full pl-11 rounded-xl bg-base-200/40 border-base-200/80 focus:bg-base-100"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <input
              type="text"
              placeholder="Filter by genre..."
              className="input input-bordered w-full sm:w-48 rounded-xl bg-base-200/40 border-base-200/80 focus:bg-base-100"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            />
            <button type="submit" className="btn btn-primary rounded-xl px-6">
              Search
            </button>
          </div>
        </form>

        {/* Results count */}
        <p className="text-sm text-base-content/45 mb-6 animate-fade-in-up delay-200">
          {total} book{total !== 1 ? "s" : ""} found
        </p>

        {/* Book grid */}
        {isLoading ? (
          <div className="flex justify-center py-24">
            <Loader className="w-7 h-7 animate-spin text-primary" />
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-24 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-base-200/60 mb-5">
              <BookOpen className="w-10 h-10 text-base-content/20" />
            </div>
            <p className="text-lg font-medium text-base-content/45">
              No books found
            </p>
            <p className="text-sm text-base-content/30 mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {books.map((book, index) => (
              <div
                key={book._id}
                className="animate-fade-in-up rounded-2xl border border-base-200/80 bg-base-100 overflow-hidden hover-lift"
                style={{ animationDelay: `${(index % 8) * 0.06}s` }}
              >
                {/* Cover */}
                <figure className="relative h-52 bg-base-200/50 flex items-center justify-center overflow-hidden">
                  {book.coverImage ? (
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  ) : (
                    <BookOpen className="w-12 h-12 text-base-content/15" />
                  )}
                  {/* Availability pill */}
                  <span
                    className={`absolute top-3 right-3 text-xs font-medium px-2.5 py-1 rounded-lg ${
                      book.availableCopies > 0
                        ? "bg-success/15 text-success"
                        : "bg-error/15 text-error"
                    }`}
                  >
                    {book.availableCopies > 0
                      ? `${book.availableCopies} avail.`
                      : "Unavailable"}
                  </span>
                </figure>

                {/* Body */}
                <div className="p-4 space-y-2.5">
                  <div>
                    <Link
                      to={`/books/${book._id}`}
                      className="font-semibold text-[15px] leading-snug hover:text-primary transition-colors line-clamp-1"
                    >
                      {book.title}
                    </Link>
                    <p className="text-sm text-base-content/45 mt-0.5">
                      {book.author}
                    </p>
                  </div>

                  {book.genre && (
                    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-lg bg-base-200/60 text-base-content/55">
                      {book.genre}
                    </span>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    {authUser?.role === "student" && (
                      <>
                        <button
                          className="btn btn-primary btn-sm flex-1 rounded-xl text-xs"
                          onClick={() => handleBorrow(book._id)}
                          disabled={book.availableCopies <= 0}
                        >
                          Borrow
                        </button>
                        <button
                          className="btn btn-ghost btn-sm rounded-xl"
                          onClick={() => toggleReadingList(book._id)}
                          title={
                            isInList(book._id)
                              ? "Remove from reading list"
                              : "Add to reading list"
                          }
                        >
                          {isInList(book._id) ? (
                            <Star className="w-4 h-4 fill-warning text-warning" />
                          ) : (
                            <StarOff className="w-4 h-4" />
                          )}
                        </button>
                      </>
                    )}
                    <Link
                      to={`/books/${book._id}`}
                      className="btn btn-ghost btn-sm flex-1 rounded-xl text-xs"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-10 animate-fade-in-up">
            <button
              className="btn btn-sm rounded-xl border border-base-200/80 bg-base-100"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-base-content/60 font-medium px-3">
              Page {page} of {totalPages}
            </span>
            <button
              className="btn btn-sm rounded-xl border border-base-200/80 bg-base-100"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseCatalog;
