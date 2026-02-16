import Book from "../models/book.model.js";

// GET /api/books — list all books with optional search & filter
export const getBooks = async (req, res) => {
  try {
    const { search, genre, page = 1, limit = 20 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
        { isbn: { $regex: search, $options: "i" } },
      ];
    }

    if (genre) {
      query.genre = { $regex: genre, $options: "i" };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Book.countDocuments(query);
    const books = await Book.find(query)
      .populate("addedBy", "fullName username")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    return res.status(200).json({
      books,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    console.error("getBooks error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/books/:id — get single book
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate(
      "addedBy",
      "fullName username"
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(book);
  } catch (error) {
    console.error("getBookById error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// POST /api/books — add new book (librarian/admin)
export const addBook = async (req, res) => {
  try {
    const {
      title,
      author,
      isbn,
      genre,
      description,
      coverImage,
      totalCopies,
      publisher,
      publishedYear,
    } = req.body;

    if (!title || !author) {
      return res
        .status(400)
        .json({ message: "Title and author are required" });
    }

    if (isbn) {
      const existing = await Book.findOne({ isbn });
      if (existing) {
        return res
          .status(400)
          .json({ message: "A book with this ISBN already exists" });
      }
    }

    const copies = totalCopies ? parseInt(totalCopies) : 1;

    const book = await Book.create({
      title,
      author,
      isbn: isbn || undefined,
      genre: genre || "",
      description: description || "",
      coverImage: coverImage || "",
      totalCopies: copies,
      availableCopies: copies,
      publisher: publisher || "",
      publishedYear: publishedYear ? parseInt(publishedYear) : undefined,
      addedBy: req.user._id,
    });

    return res.status(201).json(book);
  } catch (error) {
    console.error("addBook error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// PUT /api/books/:id — update book (librarian/admin)
export const updateBook = async (req, res) => {
  try {
    const {
      title,
      author,
      isbn,
      genre,
      description,
      coverImage,
      totalCopies,
      publisher,
      publishedYear,
    } = req.body;

    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // If totalCopies changes, adjust availableCopies proportionally
    if (totalCopies !== undefined) {
      const newTotal = parseInt(totalCopies);
      const diff = newTotal - book.totalCopies;
      book.totalCopies = newTotal;
      book.availableCopies = Math.max(0, book.availableCopies + diff);
    }

    if (title) book.title = title;
    if (author) book.author = author;
    if (isbn !== undefined) book.isbn = isbn || undefined;
    if (genre !== undefined) book.genre = genre;
    if (description !== undefined) book.description = description;
    if (coverImage !== undefined) book.coverImage = coverImage;
    if (publisher !== undefined) book.publisher = publisher;
    if (publishedYear !== undefined)
      book.publishedYear = publishedYear ? parseInt(publishedYear) : undefined;

    await book.save();

    return res.status(200).json(book);
  } catch (error) {
    console.error("updateBook error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// DELETE /api/books/:id — delete book (librarian/admin)
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    console.error("deleteBook error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
