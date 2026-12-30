import { useState, useRef, useEffect } from "react";
import api from "../api";
import Message from "./Message";
import Input from "./Input";
import Score from "./Score";

const makeSessionId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? `session-${crypto.randomUUID()}`
    : `session-${Math.random().toString(36).slice(2, 11)}`;

const now = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

export default function Chat({ settings, onExit }) {
  const { count, difficulty } = settings;

  // A fresh session ID every time an interview starts
  const [sessionId, setSessionId] = useState(makeSessionId);
  const [messages, setMessages] = useState(() => [
    {
      id: "welcome",
      author: "AI",
      time: now(),
      text: `Hello! This is a ${count}-question ${difficulty.toLowerCase()} technical interview. To get started, could you briefly introduce yourself and tell me what role you are interviewing for?`,
    },
  ]);
  const [score, setScore] = useState(50);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(false);

  const nextId = useRef(0);
  const bottomRef = useRef(null);

  const answered = scores.length;
  const finished = answered >= count;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  const newId = (prefix) => `${prefix}-${nextId.current++}`;

  const send = async (text) => {
    if (!text.trim() || loading || finished) return;

    setMessages((prev) => [
      ...prev,
      { id: newId("user"), author: "You", text, time: now() },
    ]);
    setLoading(true);

    try {
      const res = await api.post("/interview", {
        message: text,
        sessionId,
        count,
        difficulty,
        answered, // answers given before this one
      });
      setMessages((prev) => [
        ...prev,
        { id: newId("ai"), author: "AI", text: res.data.question, time: now() },
      ]);
      setScore(res.data.score);
      setScores((prev) => [...prev, res.data.score]);
    } catch (error) {
      console.error(error);
      const reason = error.response?.data?.error || "Error connecting to server.";
      setMessages((prev) => [
        ...prev,
        { id: newId("err"), author: "System", text: reason },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const restart = () => {
    setSessionId(makeSessionId());
    setScores([]);
    setScore(50);
    setMessages([
      {
        id: newId("welcome"),
        author: "AI",
        time: now(),
        text: "Let's go again. Tell me a little about yourself and the role you're aiming for.",
      },
    ]);
  };

  const average = answered
    ? Math.round(scores.reduce((a, b) => a + b, 0) / answered)
    : 0;

  return (
    <div className="interview">
      <header className="i-top">
        <button className="ghost" onClick={onExit}>← Exit</button>
        <div className="logo gold">InterviewAI</div>
        <div className="tag">{difficulty}</div>
      </header>

      <div className="progress">
        <div className="progress-label">
          Question {Math.min(answered + 1, count)} of {count}
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(answered / count) * 100}%` }} />
        </div>
      </div>

      <div className="stream">
        {messages.map((m) => (
          <Message key={m.id} author={m.author} text={m.text} time={m.time} />
        ))}
        {loading && (
          <div className="msg ai">
            <div className="bubble typing"><i /><i /><i /></div>
          </div>
        )}
        {finished && !loading && (
          <div className="summary">
            <h3>Interview complete</h3>
            <p>
              You answered {count} questions. Average score: <strong>{average}</strong>
            </p>
            <div className="modal-actions">
              <button className="ghost" onClick={onExit}>Back to home</button>
              <button className="pill-gold" onClick={restart}>Try again</button>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <footer className="i-bottom">
        <Score value={score} />
        <Input send={send} disabled={loading || finished} />
      </footer>
    </div>
  );
}
