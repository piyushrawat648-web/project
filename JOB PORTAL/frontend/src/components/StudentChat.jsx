import { useEffect, useState } from "react";
import axios from "axios";
import ChatWindow from "@/components/ChatWindow";
import { APPLICATION_API_END_POINT } from "@/utils/constant";

const StudentChat = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${APPLICATION_API_END_POINT}/get`, {
        withCredentials: true,
      })
      .then(({ data }) => {
        setApplications(data);
      })
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message ||
            "Could not load your applications"
        );
      });
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="mb-4 text-xl font-bold">Chat about your applications</h2>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

      {applications.length === 0 && !error && (
        <p>You do not have any applications yet.</p>
      )}

      <div className="space-y-3">
        {applications.map((application) => (
          <article
            key={application._id}
            className="flex flex-col gap-3 rounded border p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="font-semibold">
                {application.job?.title || "Job application"}
              </h3>
              <p className="text-sm text-gray-600">
                Status: {application.status}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedApplication(application)}
              className="w-full rounded bg-blue-600 px-3 py-2 text-white sm:w-auto"
            >
              Message recruiter
            </button>
          </article>
        ))}
      </div>

      {selectedApplication && (
        <ChatWindow
          applicationId={selectedApplication._id}
          title={`Chat: ${selectedApplication.job?.title || "Application"}`}
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </section>
  );
};

export default StudentChat;