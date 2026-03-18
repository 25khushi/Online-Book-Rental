import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
  {
    bookId: { type: Number, required: true, unique: true, index: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    pricePerDay: { type: Number, required: true, min: 0 },
    minDays: { type: Number, required: true, min: 1 },
    image: { type: String },
    desc: { type: String },
    category: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

export const Book = mongoose.models.Book || mongoose.model("Book", BookSchema);

