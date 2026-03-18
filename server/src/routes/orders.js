import express from "express";
import { z } from "zod";
import { Order } from "../models/Order.js";

export const ordersRouter = express.Router();

const orderSchema = z.object({
  paymentMethod: z.string().min(1),
  customer: z.object({
    fullName: z.string().min(1),
    mobile: z.string().min(1),
    address1: z.string().min(1),
    address2: z.string().optional().nullable(),
    city: z.string().min(1),
    state: z.string().min(1),
    pincode: z.string().min(1),
  }),
  items: z
    .array(
      z.object({
        id: z.number().int(),
        title: z.string().min(1),
        author: z.string().min(1),
        image: z.string().optional().nullable(),
        days: z.number().int().min(1),
        pricePerDay: z.number().int().min(0),
        rent: z.number().int().min(0),
        total: z.number().int().min(0),
      })
    )
    .min(1),
  totals: z.object({
    totalRent: z.number().int().min(0),
    grandTotal: z.number().int().min(0),
  }),
});

ordersRouter.get("/", async (_req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }).limit(100).lean();
  res.json({
    orders: orders.map((o) => ({
      id: String(o._id),
      createdAt: o.createdAt,
      paymentMethod: o.paymentMethod,
      customer: o.customer,
      items: (o.items || []).map((x) => ({
        id: x.bookId,
        title: x.title,
        author: x.author,
        image: x.image,
        days: x.days,
        pricePerDay: x.pricePerDay,
        rent: x.rent,
        total: x.total,
      })),
      totals: o.totals,
    })),
  });
});

ordersRouter.get("/:id", async (req, res) => {
  const order = await Order.findById(req.params.id).lean();
  if (!order) return res.status(404).json({ error: "Not found" });
  return res.json({
    order: {
      id: String(order._id),
      createdAt: order.createdAt,
      paymentMethod: order.paymentMethod,
      customer: order.customer,
      items: (order.items || []).map((x) => ({
        id: x.bookId,
        title: x.title,
        author: x.author,
        image: x.image,
        days: x.days,
        pricePerDay: x.pricePerDay,
        rent: x.rent,
        total: x.total,
      })),
      totals: order.totals,
    },
  });
});

ordersRouter.post("/", async (req, res) => {
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
  }
  const order = parsed.data;

  try {
    const created = await Order.create({
      paymentMethod: order.paymentMethod,
      customer: order.customer,
      items: order.items.map((x) => ({
        bookId: x.id,
        title: x.title,
        author: x.author,
        image: x.image || undefined,
        days: x.days,
        pricePerDay: x.pricePerDay,
        rent: x.rent,
        total: x.total,
      })),
      totals: order.totals,
    });
    res.status(201).json({ id: String(created._id), createdAt: created.createdAt });
  } catch (_e) {
    res.status(500).json({ error: "Failed to create order" });
  }
});

ordersRouter.put("/:id", async (req, res) => {
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid payload", details: parsed.error.flatten() });
  }
  const order = parsed.data;

  const updated = await Order.findByIdAndUpdate(
    req.params.id,
    {
      paymentMethod: order.paymentMethod,
      customer: order.customer,
      items: order.items.map((x) => ({
        bookId: x.id,
        title: x.title,
        author: x.author,
        image: x.image || undefined,
        days: x.days,
        pricePerDay: x.pricePerDay,
        rent: x.rent,
        total: x.total,
      })),
      totals: order.totals,
    },
    { new: true }
  ).lean();

  if (!updated) return res.status(404).json({ error: "Not found" });
  return res.json({ ok: true });
});

ordersRouter.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const deleted = await Order.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ error: "Not found" });
  return res.json({ ok: true });
});

