import ReadingList from "../models/readingList.model.js";

// GET /api/readinglist — get user's reading list
export const getReadingList = async (req, res) => {
  try {
    const list = await ReadingList.find({ userId: req.user._id })
      .populate("bookId", "title author coverImage isbn genre description availableCopies")
      .sort({ createdAt: -1 });

    return res.status(200).json(list);
  } catch (error) {
    console.error("getReadingList error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// POST /api/readinglist/:bookId — add book to reading list
export const addToReadingList = async (req, res) => {
  try {
    const { bookId } = req.params;

    const existing = await ReadingList.findOne({
      userId: req.user._id,
      bookId,
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "Book is already in your reading list" });
    }

    const entry = await ReadingList.create({
      userId: req.user._id,
      bookId,
    });

    const populated = await entry.populate(
      "bookId",
      "title author coverImage isbn genre description availableCopies"
    );

    return res.status(201).json(populated);
  } catch (error) {
    console.error("addToReadingList error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// DELETE /api/readinglist/:bookId — remove book from reading list
export const removeFromReadingList = async (req, res) => {
  try {
    const { bookId } = req.params;

    const deleted = await ReadingList.findOneAndDelete({
      userId: req.user._id,
      bookId,
    });

    if (!deleted) {
      return res
        .status(404)
        .json({ message: "Book not found in your reading list" });
    }

    return res
      .status(200)
      .json({ message: "Removed from reading list", bookId });
  } catch (error) {
    console.error("removeFromReadingList error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
