import http from "http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { Server as SocketIOServer } from "socket.io";
import { connectDb } from "./lib/db.js";
import { env } from "./lib/env.js";
import { ordersRouter } from "./routes/orders.js";
import { booksRouter } from "./routes/books.js";
import { attachIo } from "./lib/io.js";
import mongoose from "mongoose";

dotenv.config();

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (_req, res) => {
  res
    .status(200)
    .type("text")
    .send("Book Rental API is running. Use /api/health, /api/orders");
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.get("/api/debug/db", async (_req, res) => {
  try {
    const dbName = mongoose.connection?.db?.databaseName || null;
    const collections = (await mongoose.connection.db.listCollections().toArray()).map((c) => c.name);
    res.json({ ok: true, dbName, collections });
  } catch (e) {
    res.status(500).json({ ok: false, error: e?.message || "debug failed" });
  }
});

app.use("/api/orders", ordersRouter);
app.use("/api/books", booksRouter);

const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: { origin: env.CLIENT_ORIGIN, credentials: true },
});
attachIo(io);

try {
  await connectDb();
  // eslint-disable-next-line no-console
  console.log("MongoDB connected");
} catch (e) {
  // eslint-disable-next-line no-console
  console.error(
    "Failed to connect MongoDB. Start MongoDB service and verify MONGODB_URI in server/.env"
  );
  // eslint-disable-next-line no-console
  console.error(e?.message || e);
  process.exit(1);
}

server.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${env.PORT}`);
});

