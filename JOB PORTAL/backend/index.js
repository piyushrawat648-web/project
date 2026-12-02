import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { createServer } from "node:http";
import { Server } from "socket.io";

import connectDB from "./utils/db.js";
import userRouter from "./routes/user.route.js";
import companyRouter from "./routes/company.route.js";
import jobRouter from "./routes/job.route.js";
import applicationRouter from "./routes/application.route.js";
import chatRouter from "./routes/chat.route.js";

import { Message } from "./models/message.model.js";
import {
  findChatApplication,
  getChatReceiverId,
  isChatParticipant,
} from "./utils/chatAccess.js";

dotenv.config();

const app = express();
const server = createServer(app);

<<<<<<< HEAD
const allowedOrigin =process.env.FRONTEND_URL || "http://localhost:5173";
=======
const allowedOrigin = "https://project-1-e7ds.onrender.com";
>>>>>>> c529897f21c42daf5f244f51b0ffe2210063796d

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

app.use("/api/user", userRouter);
app.use("/api/company", companyRouter);
app.use("/api/job", jobRouter);
app.use("/api/application", applicationRouter);
app.use("/api/chat", chatRouter);

const io = new Server(server, {
  cors: {
    origin: allowedOrigin,
    credentials: true,
  },
});

const getCookie = (cookieHeader, name) => {
  const cookie = cookieHeader
    ?.split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : null;
};

io.use((socket, next) => {
  try {
    const token = getCookie(socket.handshake.headers.cookie, "token");

    if (!token) {
      return next(new Error("Unauthorized"));
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    if (!decoded.userId) {
      return next(new Error("Unauthorized"));
    }

    socket.data.userId = decoded.userId;
    return next();
  } catch {
    return next(new Error("Unauthorized"));
  }
});

io.on("connection", (socket) => {
  socket.on("chat:join", async ({ applicationId } = {}) => {
    try {
      const application = await findChatApplication(applicationId);

      if (!application || !isChatParticipant(application, socket.data.userId)) {
        socket.emit("chat:error", { message: "You cannot access this chat" });
        return;
      }

      socket.join(`application:${applicationId}`);
    } catch (error) {
      console.error("chat:join error:", error);
      socket.emit("chat:error", { message: "Could not join this chat" });
    }
  });

  socket.on("chat:leave", ({ applicationId } = {}) => {
    if (applicationId) {
      socket.leave(`application:${applicationId}`);
    }
  });

  socket.on("chat:send", async (payload = {}, acknowledge) => {
    try {
      const { applicationId, text } = payload;

      if (
        typeof applicationId !== "string" ||
        typeof text !== "string" ||
        !text.trim() ||
        text.trim().length > 2000
      ) {
        acknowledge?.({ ok: false, error: "Message must be 1–2000 characters" });
        return;
      }

      const application = await findChatApplication(applicationId);

      if (!application || !isChatParticipant(application, socket.data.userId)) {
        acknowledge?.({ ok: false, error: "You cannot send messages in this chat" });
        return;
      }

      const message = await Message.create({
        application: applicationId,
        sender: socket.data.userId,
        receiver: getChatReceiverId(application, socket.data.userId),
        text: text.trim(),
      });

      const populatedMessage = await message.populate(
        "sender",
        "fullName role profile.profilePhoto"
      );

      io.to(`application:${applicationId}`).emit("chat:message", populatedMessage);
      acknowledge?.({ ok: true });
    } catch (error) {
      console.error("chat:send error:", error);
      acknowledge?.({ ok: false, error: "Message could not be sent" });
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  connectDB();
  console.log(`Server running at port ${PORT}`);
});
