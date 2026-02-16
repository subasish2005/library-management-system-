import mongoose from "mongoose";

const readingListSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
  },
  { timestamps: true }
);

readingListSchema.index({ userId: 1, bookId: 1 }, { unique: true });

const ReadingList = mongoose.model("ReadingList", readingListSchema);

export default ReadingList;
