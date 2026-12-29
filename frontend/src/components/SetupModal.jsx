import { useState, useEffect } from "react";

const COUNTS = [3, 5, 10];
const LEVELS = ["Easy", "Medium", "Hard"];

export default function SetupModal({ initial, onCancel, onBegin }) {
  const [count, setCount] = useState(initial.count);
  const [difficulty, setDifficulty] = useState(initial.difficulty);

  // Esc closes the popup
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="overlay" onClick={onCancel}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Set up your interview</h2>
        <p className="modal-sub">Pick a length and a difficulty. You can change them next time.</p>

        <div className="field-label">Number of questions</div>
        <div className="choices">
          {COUNTS.map((n) => (
            <button
              key={n}
              className={`choice ${count === n ? "on" : ""}`}
              onClick={() => setCount(n)}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="field-label">Difficulty</div>
        <div className="choices">
          {LEVELS.map((l) => (
            <button
              key={l}
              className={`choice ${difficulty === l ? "on" : ""}`}
              onClick={() => setDifficulty(l)}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="modal-actions">
          <button className="ghost" onClick={onCancel}>Cancel</button>
          <button className="pill-pink" onClick={() => onBegin({ count, difficulty })}>
            Begin interview <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
