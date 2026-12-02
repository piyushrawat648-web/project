import { Message } from "../models/message.model.js";
import {
  findChatApplication,
  isChatParticipant,
} from "../utils/chatAccess.js";

export const getChatMessages = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const application = await findChatApplication(applicationId);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (!isChatParticipant(application, req.id)) {
      return res.status(403).json({ message: "You cannot access this chat" });
    }

    const messages = await Message.find({ application: applicationId })
      .sort({ createdAt: 1 })
      .limit(200)
      .populate("sender", "fullName role profile.profilePhoto");

    return res.status(200).json(messages);
  } catch (error) {
    console.error("getChatMessages error:", error);
    return res.status(500).json({ message: "Could not load chat messages" });
  }
};