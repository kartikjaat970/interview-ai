export default function Message({ author, text, time }) {
  const kind = author === "You" ? "user" : author === "System" ? "system" : "ai";
  const label = kind === "user" ? "You" : kind === "ai" ? "AI Interviewer" : "System";

  return (
    <div className={`msg ${kind}`}>
      <div className="bubble">{text}</div>
      <small>
        {label}
        {time ? ` · ${time}` : ""}
      </small>
    </div>
  );
}
