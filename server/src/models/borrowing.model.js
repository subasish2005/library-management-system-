import mongoose from "mongoose";

const borrowingSchema = new mongoose.Schema(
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
    borrowDate: {
      type: Date,
    },
    dueDate: {
      type: Date,
    },
    returnDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["requested", "approved", "returned", "overdue", "rejected"],
      default: "requested",
    },
    fine: {
      type: Number,
      default: 0,
    },
    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

borrowingSchema.index({ userId: 1, status: 1 });
borrowingSchema.index({ status: 1 });

const Borrowing = mongoose.model("Borrowing", borrowingSchema);

export default Borrowing;
