import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || API_BASE_URL;
const CHAT_API_URL = `${API_BASE_URL}/api/chat`;

const mergeMessages = (previous, incoming) => {
  const messagesById = new Map();

  [...previous, ...incoming].forEach((message) => {
    messagesById.set(message._id, message);
  });

  return [...messagesById.values()].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  );
};

const ChatWindow = ({ applicationId, title, onClose }) => {
  const socketRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!applicationId) return undefined;

    const socket = io(SOCKET_URL, {
      withCredentials: true,
      autoConnect: false,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("chat:join", { applicationId });
    });

    socket.on("disconnect", () => setConnected(false));

    socket.on("connect_error", () => {
      setError("Chat connection failed. Please log in and try again.");
    });

    socket.on("chat:error", (data) => {
      setError(data.message || "Chat error");
    });

    socket.on("chat:message", (message) => {
      setMessages((previous) => mergeMessages(previous, [message]));
    });

    socket.connect();

    axios
      .get(`${CHAT_API_URL}/${applicationId}/messages`, {
        withCredentials: true,
      })
      .then(({ data }) => {
        setMessages((previous) => mergeMessages(previous, data));
      })
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message || "Could not load messages"
        );
      });

    return () => {
      socket.emit("chat:leave", { applicationId });
      socket.disconnect();
      socketRef.current = null;
    };
  }, [applicationId]);

  const sendMessage = (event) => {
    event.preventDefault();

    const messageText = text.trim();
    const socket = socketRef.current;

    if (!messageText || !socket?.connected) return;

    setError("");

    socket.timeout(5000).emit(
      "chat:send",
      { applicationId, text: messageText },
      (timeoutError, response) => {
        if (timeoutError) {
          setError("Message send timed out. Please try again.");
          return;
        }

        if (!response?.ok) {
          setError(response?.error || "Message could not be sent");
          return;
        }

        setText("");
      }
    );
  };

  return (
    <section className="fixed bottom-4 right-4 z-50 flex h-120 max-h-[calc(100dvh-2rem)] w-90 max-w-[calc(100vw-2rem)] flex-col rounded-lg border bg-white shadow-xl">
      <header className="flex items-center justify-between border-b p-3">
        <div>
          <h2 className="break-words font-semibold">{title || "Application chat"}</h2>
          <p className="text-xs text-gray-500">
            {connected ? "Connected" : "Connecting..."}
          </p>
        </div>

        <button type="button" onClick={onClose} aria-label="Close chat">
          Close
        </button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.map((message) => (
          <article key={message._id} className="rounded bg-gray-100 p-2">
            <p className="text-xs font-semibold">
              {message.sender?.fullName || "User"}
            </p>
            <p className="wrap-break-word">{message.text}</p>
            <time className="text-xs text-gray-500">
              {new Date(message.createdAt).toLocaleString()}
            </time>
          </article>
        ))}
      </div>

      {error && <p className="px-3 text-sm text-red-600">{error}</p>}

      <form onSubmit={sendMessage} className="flex gap-2 border-t p-3">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={2000}
          placeholder="Type a message..."
          className="min-w-0 flex-1 rounded border px-2 py-1"
        />
        <button
          type="submit"
          disabled={!connected || !text.trim()}
          className="rounded bg-blue-600 px-3 py-1 text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default ChatWindow;