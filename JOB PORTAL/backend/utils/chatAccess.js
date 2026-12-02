import { Application } from "../models/application.model.js";

export const findChatApplication = async (applicationId) => {
  return Application.findById(applicationId)
    .select("applicant job")
    .populate({
      path: "job",
      select: "created_by",
    });
};

export const isChatParticipant = (application, userId) => {
  if (!application?.job?.created_by) return false;

  const id = String(userId);

  return (
    String(application.applicant) === id ||
    String(application.job.created_by) === id
  );
};

export const getChatReceiverId = (application, senderId) => {
  const sender = String(senderId);

  if (String(application.applicant) === sender) {
    return application.job.created_by;
  }

  return application.applicant;
};