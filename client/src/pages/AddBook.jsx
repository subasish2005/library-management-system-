import { useState } from "react";
import { useBookStore } from "../store/useBookStore";
import { useNavigate } from "react-router-dom";
import {
  BookPlus,
  Loader,
  Type,
  UserPen,
  Hash,
  Layers,
  FileText,
  Image,
  Copy,
  Building2,
  Calendar,
  ArrowLeft,
  Sparkles,
  BookOpen,
} from "lucide-react";

const GENRE_OPTIONS = [
  "Fiction",
  "Non-Fiction",
  "Science",
  "History",
  "Biography",
  "Fantasy",
  "Mystery",
  "Romance",
  "Thriller",
  "Self-Help",
  "Technology",
  "Philosophy",
  "Poetry",
  "Comics",
  "Education",
];

const AddBook = () => {
  const { addBook, isLoading } = useBookStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    genre: "",
    description: "",
    coverImage: "",
    totalCopies: 1,
    publisher: "",
    publishedYear: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await addBook(formData);
    if (result) {
      navigate("/manage-books");
    }
  };

  const isFilled = formData.title && formData.author;

  return (
    <div className="min-h-screen bg-base-200/50 pt-20">
      <div className="page-container container mx-auto px-4 py-8 max-w-4xl">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="btn btn-ghost btn-sm rounded-xl gap-2 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        {/* Header */}
        <div className="animate-fade-in-up mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <BookPlus className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Add New Book</h1>
              <p className="text-base-content/45 text-sm mt-0.5">
                Fill in the details below to add a new book to the library catalog
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Two-column layout: form + preview */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* Left — Main form */}
            <div className="flex-1 space-y-5">
              {/* Essential Info Card */}
              <div className="animate-fade-in-up bg-base-100 rounded-2xl border border-base-200/80 p-6">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <h2 className="text-sm font-semibold tracking-wide text-base-content/70">
                    Essential Information
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                        <Type className="w-3.5 h-3.5 text-primary/50" />
                        Book Title <span className="text-error">*</span>
                      </span>
                    </label>
                    <input
                      type="text"
                      name="title"
                      placeholder="e.g. The Great Gatsby"
                      className="input input-bordered rounded-xl focus:input-primary transition-all"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                        <UserPen className="w-3.5 h-3.5 text-primary/50" />
                        Author <span className="text-error">*</span>
                      </span>
                    </label>
                    <input
                      type="text"
                      name="author"
                      placeholder="e.g. F. Scott Fitzgerald"
                      className="input input-bordered rounded-xl focus:input-primary transition-all"
                      value={formData.author}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-control">
                      <label className="label pb-1">
                        <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                          <Hash className="w-3.5 h-3.5 text-primary/50" />
                          ISBN
                        </span>
                      </label>
                      <input
                        type="text"
                        name="isbn"
                        placeholder="978-3-16-148410-0"
                        className="input input-bordered rounded-xl focus:input-primary transition-all"
                        value={formData.isbn}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-control">
                      <label className="label pb-1">
                        <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                          <Layers className="w-3.5 h-3.5 text-primary/50" />
                          Genre
                        </span>
                      </label>
                      <select
                        name="genre"
                        className="select select-bordered rounded-xl focus:select-primary transition-all"
                        value={formData.genre}
                        onChange={handleChange}
                      >
                        <option value="">Select a genre</option>
                        {GENRE_OPTIONS.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description Card */}
              <div className="animate-fade-in-up bg-base-100 rounded-2xl border border-base-200/80 p-6" style={{ animationDelay: "0.05s" }}>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  <h2 className="text-sm font-semibold tracking-wide text-base-content/70">
                    Description & Media
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-secondary/50" />
                        Description
                      </span>
                    </label>
                    <textarea
                      name="description"
                      placeholder="Write a brief summary of the book..."
                      className="textarea textarea-bordered rounded-xl focus:textarea-secondary transition-all h-28 leading-relaxed"
                      value={formData.description}
                      onChange={handleChange}
                    />
                    <label className="label pt-1">
                      <span className="label-text-alt text-base-content/45">
                        {formData.description.length} characters
                      </span>
                    </label>
                  </div>

                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                        <Image className="w-3.5 h-3.5 text-secondary/50" />
                        Cover Image URL
                      </span>
                    </label>
                    <input
                      type="url"
                      name="coverImage"
                      placeholder="https://example.com/cover.jpg"
                      className="input input-bordered rounded-xl focus:input-secondary transition-all"
                      value={formData.coverImage}
                      onChange={handleChange}
                    />
                    {formData.coverImage && (
                      <div className="mt-3 p-2 bg-base-200/60 rounded-xl inline-block">
                        <img
                          src={formData.coverImage}
                          alt="Cover preview"
                          className="w-20 h-28 object-cover rounded-lg"
                          onError={(e) => (e.target.style.display = "none")}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Publishing Details Card */}
              <div className="animate-fade-in-up bg-base-100 rounded-2xl border border-base-200/80 p-6" style={{ animationDelay: "0.1s" }}>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <h2 className="text-sm font-semibold tracking-wide text-base-content/70">
                    Publishing Details
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                        <Copy className="w-3.5 h-3.5 text-accent/50" />
                        Total Copies
                      </span>
                    </label>
                    <input
                      type="number"
                      name="totalCopies"
                      min="1"
                      className="input input-bordered rounded-xl focus:input-accent transition-all"
                      value={formData.totalCopies}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-accent/50" />
                        Publisher
                      </span>
                    </label>
                    <input
                      type="text"
                      name="publisher"
                      placeholder="e.g. Penguin Books"
                      className="input input-bordered rounded-xl focus:input-accent transition-all"
                      value={formData.publisher}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label pb-1">
                      <span className="text-sm font-medium text-base-content/70 flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-accent/50" />
                        Published Year
                      </span>
                    </label>
                    <input
                      type="number"
                      name="publishedYear"
                      placeholder="e.g. 2024"
                      min="1000"
                      max={new Date().getFullYear()}
                      className="input input-bordered rounded-xl focus:input-accent transition-all"
                      value={formData.publishedYear}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Live Preview Card */}
            <div className="lg:w-72 shrink-0">
              <div className="lg:sticky lg:top-24 space-y-4">
                <div className="animate-fade-in-up bg-base-100 rounded-2xl border border-base-200/80 overflow-hidden" style={{ animationDelay: "0.08s" }}>
                  <div className="px-5 py-3.5 border-b border-base-200/80">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/45">
                      Live Preview
                    </h2>
                  </div>
                  <div className="p-4">
                    {/* Mini book card preview */}
                    <div className="rounded-xl border border-base-200/80 overflow-hidden bg-base-100">
                      <div className="h-40 bg-base-200/60 flex items-center justify-center overflow-hidden">
                        {formData.coverImage ? (
                          <img
                            src={formData.coverImage}
                            alt="Preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.nextSibling.style.display = "flex";
                            }}
                          />
                        ) : null}
                        <div
                          className={`flex flex-col items-center justify-center gap-2 ${
                            formData.coverImage ? "hidden" : ""
                          }`}
                        >
                          <BookOpen className="w-10 h-10 text-base-content/15" />
                          <span className="text-xs text-base-content/30">
                            No cover
                          </span>
                        </div>
                      </div>
                      <div className="p-3.5 space-y-2">
                        <h3 className="font-bold text-sm line-clamp-2 min-h-10">
                          {formData.title || (
                            <span className="text-base-content/20 italic">
                              Book Title
                            </span>
                          )}
                        </h3>
                        <p className="text-xs text-base-content/45">
                          {formData.author || (
                            <span className="text-base-content/20 italic">
                              Author Name
                            </span>
                          )}
                        </p>
                        <div className="flex gap-1.5 flex-wrap">
                          {formData.genre && (
                            <span className="badge badge-primary badge-xs">
                              {formData.genre}
                            </span>
                          )}
                          {formData.publishedYear && (
                            <span className="badge badge-ghost badge-xs">
                              {formData.publishedYear}
                            </span>
                          )}
                        </div>
                        {formData.totalCopies && (
                          <p className="text-xs text-success font-medium mt-1">
                            {formData.totalCopies} cop{formData.totalCopies > 1 ? "ies" : "y"} available
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Completion indicator */}
                <div className="animate-fade-in-up bg-base-100 rounded-2xl border border-base-200/80 p-4" style={{ animationDelay: "0.12s" }}>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-base-content/45 mb-3">
                    Completion
                  </h3>
                  <div className="space-y-2.5">
                    {[
                      { label: "Title", filled: !!formData.title },
                      { label: "Author", filled: !!formData.author },
                      { label: "ISBN", filled: !!formData.isbn },
                      { label: "Genre", filled: !!formData.genre },
                      { label: "Description", filled: !!formData.description },
                      { label: "Cover", filled: !!formData.coverImage },
                      { label: "Publisher", filled: !!formData.publisher },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-2.5 text-xs"
                      >
                        <div
                          className={`w-2 h-2 rounded-full transition-colors ${
                            item.filled ? "bg-success" : "bg-base-300"
                          }`}
                        />
                        <span
                          className={
                            item.filled
                              ? "text-base-content"
                              : "text-base-content/45"
                          }
                        >
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4">
                    <progress
                      className="progress progress-success w-full"
                      value={
                        [
                          formData.title,
                          formData.author,
                          formData.isbn,
                          formData.genre,
                          formData.description,
                          formData.coverImage,
                          formData.publisher,
                        ].filter(Boolean).length
                      }
                      max="7"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="animate-fade-in-up bg-base-100 rounded-2xl border border-base-200/80 p-5" style={{ animationDelay: "0.15s" }}>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className={`btn flex-1 gap-2 rounded-xl shadow-md shadow-primary/20 ${
                  isFilled ? "btn-primary" : "btn-disabled"
                }`}
                disabled={isLoading || !isFilled}
              >
                {isLoading ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <BookPlus className="w-5 h-5" />
                    Add to Library
                  </>
                )}
              </button>
              <button
                type="button"
                className="btn btn-ghost rounded-xl gap-2"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
