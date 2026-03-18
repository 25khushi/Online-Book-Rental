import express from "express";
import { z } from "zod";
import { Book } from "../models/Book.js";

export const booksRouter = express.Router();

const bookSchema = z.object({
  bookId: z.number().int().positive(),
  title: z.string().min(1),
  author: z.string().min(1),
  pricePerDay: z.number().int().min(0),
  minDays: z.number().int().min(1),
  image: z.string().optional().nullable(),
  desc: z.string().optional().nullable(),
  category: z.string().optional().nullable(),
  isActive: z.boolean().optional(),
});

booksRouter.get("/", async (req, res) => {
  const activeOnly = req.query.active === "1" || req.query.active === "true";
  const q = activeOnly ? { isActive: true } : {};
  const books = await Book.find(q).sort({ bookId: 1 }).lean();
  res.json({
    books: books.map((b) => ({
      id: String(b._id),
      bookId: b.bookId,
      title: b.title,
      author: b.author,
      price: b.pricePerDay,
      minDays: b.minDays,
      image: b.image,
      desc: b.desc,
      category: b.category,
      isActive: b.isActive,
    })),
  });
});

booksRouter.get("/:bookId", async (req, res) => {
  const bookId = Number(req.params.bookId);
  if (!Number.isFinite(bookId)) return res.status(400).json({ error: "Invalid bookId" });
  const book = await Book.findOne({ bookId }).lean();
  if (!book) return res.status(404).json({ error: "Not found" });
  res.json({
    book: {
      id: String(book._id),
      bookId: book.bookId,
      title: book.title,
      author: book.author,
      price: book.pricePerDay,
      minDays: book.minDays,
      image: book.image,
      desc: book.desc,
      category: book.category,
      isActive: book.isActive,
    },
  });
});

booksRouter.post("/", async (req, res) => {
  const parsed = bookSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
  }
  try {
    const b = parsed.data;
    const created = await Book.create({
      bookId: b.bookId,
      title: b.title,
      author: b.author,
      pricePerDay: b.pricePerDay,
      minDays: b.minDays,
      image: b.image || undefined,
      desc: b.desc || undefined,
      category: b.category || undefined,
      isActive: b.isActive ?? true,
    });
    res.status(201).json({ id: String(created._id) });
  } catch (e) {
    if (String(e?.code) === "11000") {
      return res.status(409).json({ error: "bookId already exists" });
    }
    return res.status(500).json({ error: "Failed to create book" });
  }
});

booksRouter.put("/:bookId", async (req, res) => {
  const bookId = Number(req.params.bookId);
  if (!Number.isFinite(bookId)) return res.status(400).json({ error: "Invalid bookId" });

  const parsed = bookSchema.partial().safeParse({ ...req.body, bookId });
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
  }

  const b = parsed.data;
  const updated = await Book.findOneAndUpdate(
    { bookId },
    {
      ...(b.title !== undefined ? { title: b.title } : {}),
      ...(b.author !== undefined ? { author: b.author } : {}),
      ...(b.pricePerDay !== undefined ? { pricePerDay: b.pricePerDay } : {}),
      ...(b.minDays !== undefined ? { minDays: b.minDays } : {}),
      ...(b.image !== undefined ? { image: b.image || undefined } : {}),
      ...(b.desc !== undefined ? { desc: b.desc || undefined } : {}),
      ...(b.category !== undefined ? { category: b.category || undefined } : {}),
      ...(b.isActive !== undefined ? { isActive: b.isActive } : {}),
    },
    { new: true }
  ).lean();

  if (!updated) return res.status(404).json({ error: "Not found" });
  return res.json({ ok: true });
});

booksRouter.delete("/:bookId", async (req, res) => {
  const bookId = Number(req.params.bookId);
  if (!Number.isFinite(bookId)) return res.status(400).json({ error: "Invalid bookId" });
  const deleted = await Book.findOneAndDelete({ bookId }).lean();
  if (!deleted) return res.status(404).json({ error: "Not found" });
  return res.json({ ok: true });
});

