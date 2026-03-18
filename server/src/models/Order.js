import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    bookId: { type: Number, required: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    image: { type: String },
    days: { type: Number, required: true, min: 1 },
    pricePerDay: { type: Number, required: true, min: 0 },
    rent: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    paymentMethod: { type: String, required: true },
    customer: {
      fullName: { type: String, required: true },
      mobile: { type: String, required: true },
      address1: { type: String, required: true },
      address2: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    items: { type: [OrderItemSchema], required: true },
    totals: {
      totalRent: { type: Number, required: true, min: 0 },
      grandTotal: { type: Number, required: true, min: 0 },
    },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" } }
);

export const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);

