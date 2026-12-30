// Live score shown as a small gold bar
export default function Score({ value }) {
  return (
    <div className="score">
      <div className="score-top">
        <span>Answer score</span>
        <strong>{value}</strong>
      </div>
      <div className="score-track">
        <div className="score-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
