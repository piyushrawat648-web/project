import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { getChatMessages } from "../controllers/chat.controller.js";

const chatRouter = express.Router();

chatRouter.get("/:applicationId/messages", isAuth, getChatMessages);

export default chatRouter;
