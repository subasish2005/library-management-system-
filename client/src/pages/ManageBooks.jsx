import { useEffect, useState } from "react";
import { useBookStore } from "../store/useBookStore";
import { Link } from "react-router-dom";
import {
  Search,
  BookOpen,
  Pencil,
  Trash2,
  Loader,
  Plus,
  X,
  Save,
} from "lucide-react";

const ManageBooks = () => {
  const { books, isLoading, getBooks, deleteBook, updateBook, total } =
    useBookStore();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    getBooks({ limit: 100 });
  }, [getBooks]);

  const handleSearch = (e) => {
    e.preventDefault();
    getBooks({ search, limit: 100 });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      await deleteBook(id);
    }
  };

  const startEdit = (book) => {
    setEditingId(book._id);
    setEditData({
      title: book.title,
      author: book.author,
      isbn: book.isbn || "",
      genre: book.genre || "",
      totalCopies: book.totalCopies,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const saveEdit = async () => {
    await updateBook(editingId, editData);
    setEditingId(null);
    setEditData({});
  };

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto px-4 py-10 max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in-up">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Manage Books</h1>
            <p className="text-sm text-base-content/45 mt-1">
              {total} books in catalog
            </p>
          </div>
          <Link
            to="/add-book"
            className="btn btn-primary btn-sm rounded-xl shadow-sm gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Book
          </Link>
        </div>

        {/* Search */}
        <div className="animate-fade-in-up delay-100 mb-8">
          <form
            onSubmit={handleSearch}
            className="flex gap-2 bg-base-100 p-2 rounded-2xl border border-base-200/80"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/35" />
              <input
                type="text"
                placeholder="Search by title, author, or ISBN..."
                className="input input-bordered rounded-xl w-full pl-10 bg-transparent border-0 focus:outline-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary btn-sm rounded-xl px-5"
            >
              Search
            </button>
          </form>
        </div>

        {/* Content */}
        <div className="animate-fade-in-up delay-200">
          {isLoading ? (
            <div className="flex justify-center py-24">
              <Loader className="w-6 h-6 animate-spin text-base-content/30" />
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-2xl bg-base-200/60 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-7 h-7 text-base-content/25" />
              </div>
              <p className="text-base-content/45 font-medium">No books found</p>
              <p className="text-sm text-base-content/30 mt-1">
                Try adjusting your search or add a new book
              </p>
            </div>
          ) : (
            <div className="bg-base-100 rounded-2xl border border-base-200/80 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr className="border-b border-base-200/80">
                      <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30">
                        Book
                      </th>
                      <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30">
                        ISBN
                      </th>
                      <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30">
                        Genre
                      </th>
                      <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30">
                        Copies
                      </th>
                      <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30">
                        Available
                      </th>
                      <th className="text-xs font-semibold uppercase tracking-wider text-base-content/45 bg-base-200/30">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-base-200/80">
                    {books.map((book) => (
                      <tr
                        key={book._id}
                        className="hover:bg-base-200/30 transition-colors duration-150"
                      >
                        {editingId === book._id ? (
                          <>
                            <td>
                              <input
                                type="text"
                                className="input input-bordered input-sm rounded-xl w-40"
                                value={editData.title}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    title: e.target.value,
                                  })
                                }
                              />
                              <input
                                type="text"
                                className="input input-bordered input-sm rounded-xl w-40 mt-1.5"
                                value={editData.author}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    author: e.target.value,
                                  })
                                }
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                className="input input-bordered input-sm rounded-xl w-28"
                                value={editData.isbn}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    isbn: e.target.value,
                                  })
                                }
                              />
                            </td>
                            <td>
                              <input
                                type="text"
                                className="input input-bordered input-sm rounded-xl w-24"
                                value={editData.genre}
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    genre: e.target.value,
                                  })
                                }
                              />
                            </td>
                            <td>
                              <input
                                type="number"
                                className="input input-bordered input-sm rounded-xl w-16"
                                value={editData.totalCopies}
                                min="0"
                                onChange={(e) =>
                                  setEditData({
                                    ...editData,
                                    totalCopies: parseInt(e.target.value),
                                  })
                                }
                              />
                            </td>
                            <td className="text-sm text-base-content/60">
                              {book.availableCopies}
                            </td>
                            <td>
                              <div className="flex gap-1">
                                <button
                                  className="p-1.5 rounded-lg bg-success/10 text-success hover:bg-success/20 transition-colors"
                                  onClick={saveEdit}
                                >
                                  <Save className="w-4 h-4" />
                                </button>
                                <button
                                  className="p-1.5 rounded-lg hover:bg-base-200/60 transition-colors"
                                  onClick={cancelEdit}
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </>
                        ) : (
                          <>
                            <td>
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-base-200/60 flex items-center justify-center overflow-hidden shrink-0">
                                  {book.coverImage ? (
                                    <img
                                      src={book.coverImage}
                                      alt={book.title}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <BookOpen className="w-4 h-4 text-base-content/25" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="font-medium text-sm truncate">
                                    {book.title}
                                  </div>
                                  <div className="text-xs text-base-content/45 truncate">
                                    {book.author}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="text-sm text-base-content/50">
                              {book.isbn || "—"}
                            </td>
                            <td>
                              {book.genre ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-base-200/50 text-xs font-medium text-base-content/60">
                                  {book.genre}
                                </span>
                              ) : (
                                <span className="text-base-content/30">—</span>
                              )}
                            </td>
                            <td className="text-sm font-medium">
                              {book.totalCopies}
                            </td>
                            <td>
                              <span
                                className={`text-sm font-semibold ${
                                  book.availableCopies > 0
                                    ? "text-success"
                                    : "text-error"
                                }`}
                              >
                                {book.availableCopies}
                              </span>
                            </td>
                            <td>
                              <div className="flex gap-0.5">
                                <button
                                  className="p-1.5 rounded-lg hover:bg-base-200/60 transition-colors text-base-content/50 hover:text-base-content"
                                  onClick={() => startEdit(book)}
                                >
                                  <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                  className="p-1.5 rounded-lg hover:bg-error/10 transition-colors text-base-content/50 hover:text-error"
                                  onClick={() => handleDelete(book._id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageBooks;
