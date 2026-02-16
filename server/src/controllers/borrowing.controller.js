import Borrowing from "../models/borrowing.model.js";
import Book from "../models/book.model.js";
import ReadingList from "../models/readingList.model.js";

// POST /api/borrowings/request/:bookId — student requests to borrow
export const requestBorrow = async (req, res) => {
  try {
    const { bookId } = req.params;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.availableCopies <= 0) {
      return res
        .status(400)
        .json({ message: "No copies available for borrowing" });
    }

    // Check if user already has an active request/borrow for this book
    const existing = await Borrowing.findOne({
      userId: req.user._id,
      bookId,
      status: { $in: ["requested", "approved"] },
    });

    if (existing) {
      return res.status(400).json({
        message:
          existing.status === "requested"
            ? "You already have a pending request for this book"
            : "You already have this book borrowed",
      });
    }

    const borrowing = await Borrowing.create({
      userId: req.user._id,
      bookId,
    });

    const populated = await borrowing.populate([
      { path: "bookId", select: "title author coverImage" },
      { path: "userId", select: "fullName username email" },
    ]);

    return res.status(201).json(populated);
  } catch (error) {
    console.error("requestBorrow error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/borrowings/my — student gets their borrowings
export const getMyBorrowings = async (req, res) => {
  try {
    const { status } = req.query;
    const query = { userId: req.user._id };
    if (status) query.status = status;

    const borrowings = await Borrowing.find(query)
      .populate("bookId", "title author coverImage isbn genre")
      .populate("issuedBy", "fullName username")
      .sort({ createdAt: -1 });

    return res.status(200).json(borrowings);
  } catch (error) {
    console.error("getMyBorrowings error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/borrowings/my/stats — student borrowing stats
export const getMyStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [borrowed, overdue, returned] = await Promise.all([
      Borrowing.countDocuments({ userId, status: "approved" }),
      Borrowing.countDocuments({ userId, status: "overdue" }),
      Borrowing.countDocuments({ userId, status: "returned" }),
    ]);

    return res.status(200).json({
      borrowed,
      overdue,
      totalRead: returned,
    });
  } catch (error) {
    console.error("getMyStats error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/borrowings/my/due-soon — books due within 3 days
export const getDueSoon = async (req, res) => {
  try {
    const now = new Date();
    const threeDaysFromNow = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

    const borrowings = await Borrowing.find({
      userId: req.user._id,
      status: "approved",
      dueDate: { $lte: threeDaysFromNow, $gte: now },
    })
      .populate("bookId", "title author coverImage")
      .sort({ dueDate: 1 });

    return res.status(200).json(borrowings);
  } catch (error) {
    console.error("getDueSoon error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/borrowings/all — librarian gets all borrowings
export const getAllBorrowings = async (req, res) => {
  try {
    const { status } = req.query;
    const query = {};
    if (status) query.status = status;

    const borrowings = await Borrowing.find(query)
      .populate("bookId", "title author coverImage isbn")
      .populate("userId", "fullName username email")
      .populate("issuedBy", "fullName username")
      .sort({ createdAt: -1 });

    return res.status(200).json(borrowings);
  } catch (error) {
    console.error("getAllBorrowings error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/borrowings/pending — librarian gets pending requests
export const getPendingRequests = async (req, res) => {
  try {
    const borrowings = await Borrowing.find({ status: "requested" })
      .populate("bookId", "title author coverImage isbn availableCopies")
      .populate("userId", "fullName username email")
      .sort({ createdAt: 1 });

    return res.status(200).json(borrowings);
  } catch (error) {
    console.error("getPendingRequests error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// PATCH /api/borrowings/approve/:id — librarian approves request
export const approveRequest = async (req, res) => {
  try {
    const borrowing = await Borrowing.findById(req.params.id);
    if (!borrowing) {
      return res.status(404).json({ message: "Borrowing request not found" });
    }

    if (borrowing.status !== "requested") {
      return res
        .status(400)
        .json({ message: "This request has already been processed" });
    }

    const book = await Book.findById(borrowing.bookId);
    if (!book || book.availableCopies <= 0) {
      return res
        .status(400)
        .json({ message: "No copies available to approve" });
    }

    // Set borrow date and due date (14 days from now)
    borrowing.status = "approved";
    borrowing.borrowDate = new Date();
    borrowing.dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    borrowing.issuedBy = req.user._id;
    await borrowing.save();

    // Decrease available copies
    book.availableCopies -= 1;
    await book.save();

    // Auto-add to the student's reading list (if not already there)
    const alreadyInList = await ReadingList.findOne({
      userId: borrowing.userId,
      bookId: borrowing.bookId,
    });
    if (!alreadyInList) {
      await ReadingList.create({
        userId: borrowing.userId,
        bookId: borrowing.bookId,
      });
    }

    const populated = await borrowing.populate([
      { path: "bookId", select: "title author coverImage" },
      { path: "userId", select: "fullName username email" },
      { path: "issuedBy", select: "fullName username" },
    ]);

    return res.status(200).json(populated);
  } catch (error) {
    console.error("approveRequest error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// PATCH /api/borrowings/reject/:id — librarian rejects request
export const rejectRequest = async (req, res) => {
  try {
    const borrowing = await Borrowing.findById(req.params.id);
    if (!borrowing) {
      return res.status(404).json({ message: "Borrowing request not found" });
    }

    if (borrowing.status !== "requested") {
      return res
        .status(400)
        .json({ message: "This request has already been processed" });
    }

    borrowing.status = "rejected";
    await borrowing.save();

    const populated = await borrowing.populate([
      { path: "bookId", select: "title author coverImage" },
      { path: "userId", select: "fullName username email" },
    ]);

    return res.status(200).json(populated);
  } catch (error) {
    console.error("rejectRequest error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// PATCH /api/borrowings/return/:id — librarian processes return
export const processReturn = async (req, res) => {
  try {
    const borrowing = await Borrowing.findById(req.params.id);
    if (!borrowing) {
      return res.status(404).json({ message: "Borrowing record not found" });
    }

    if (borrowing.status !== "approved" && borrowing.status !== "overdue") {
      return res
        .status(400)
        .json({ message: "This book is not currently borrowed" });
    }

    borrowing.status = "returned";
    borrowing.returnDate = new Date();

    // Calculate fine if overdue (₹5 per day)
    if (borrowing.dueDate && new Date() > borrowing.dueDate) {
      const daysOverdue = Math.ceil(
        (new Date() - borrowing.dueDate) / (1000 * 60 * 60 * 24)
      );
      borrowing.fine = daysOverdue * 5;
    }

    await borrowing.save();

    // Increase available copies
    const book = await Book.findById(borrowing.bookId);
    if (book) {
      book.availableCopies = Math.min(
        book.totalCopies,
        book.availableCopies + 1
      );
      await book.save();
    }

    const populated = await borrowing.populate([
      { path: "bookId", select: "title author coverImage" },
      { path: "userId", select: "fullName username email" },
    ]);

    return res.status(200).json(populated);
  } catch (error) {
    console.error("processReturn error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/borrowings/overdue — librarian gets overdue borrowings
export const getOverdueBorrowings = async (req, res) => {
  try {
    // First mark any approved borrowings past due date as overdue
    await Borrowing.updateMany(
      {
        status: "approved",
        dueDate: { $lt: new Date() },
      },
      { $set: { status: "overdue" } }
    );

    const borrowings = await Borrowing.find({ status: "overdue" })
      .populate("bookId", "title author coverImage isbn")
      .populate("userId", "fullName username email")
      .populate("issuedBy", "fullName username")
      .sort({ dueDate: 1 });

    return res.status(200).json(borrowings);
  } catch (error) {
    console.error("getOverdueBorrowings error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/borrowings/stats — librarian dashboard stats
export const getLibrarianStats = async (req, res) => {
  try {
    const [totalBooks, issued, overdue, pending] = await Promise.all([
      (await import("../models/book.model.js")).default.countDocuments(),
      Borrowing.countDocuments({ status: "approved" }),
      Borrowing.countDocuments({
        status: "approved",
        dueDate: { $lt: new Date() },
      }).then(async (overdueApproved) => {
        const alreadyOverdue = await Borrowing.countDocuments({
          status: "overdue",
        });
        return overdueApproved + alreadyOverdue;
      }),
      Borrowing.countDocuments({ status: "requested" }),
    ]);

    return res.status(200).json({
      totalBooks,
      issued,
      overdue,
      pending,
    });
  } catch (error) {
    console.error("getLibrarianStats error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
