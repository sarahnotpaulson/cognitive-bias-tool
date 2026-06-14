function ScoreBar({ score, biasCount, inputLen }) {
  const color = score >= 70 ? "#1D9E75" : score >= 40 ? "#BA7517" : "#D85A30";
  const label =
    score >= 70
      ? "Low bias risk"
      : score >= 40
      ? "Moderate bias detected"
      : "High bias risk";

  return (
    <div className="score-bar">
      <div className="score-num" style={{ color }}>
        {score}
      </div>
      <div className="score-detail">
        <div className="score-label">
          {label} — {biasCount} bias{biasCount !== 1 ? "es" : ""} found across{" "}
          {inputLen} characters
        </div>
        <div className="score-track">
          <div
            className="score-fill"
            style={{ width: `${score}%`, background: color }}
          />
        </div>
      </div>
    </div>
  );
}

function BiasCard({ bias }) {
  return (
    <div className={`bias-card severity-${bias.severity}`}>
      <div className="bias-top">
        <div>
          <div className="bias-name">{bias.name}</div>
          {bias.system && (
            <div className="bias-system">{bias.system}</div>
          )}
        </div>
        <span className={`bias-badge badge-${bias.severity}`}>
          {bias.severity} severity
        </span>
      </div>
      {bias.matched && (
        <div className="bias-quote">"{bias.matched}"</div>
      )}
      <div className="bias-explain">{bias.explain}</div>
      <div className="bias-fix">
        <span>Suggested fix:</span> {bias.fix}
      </div>
    </div>
  );
}

export default function ResultsArea({ results }) {
  const { biases, biasScore, inputLen } = results;

  const sorted = [...biases].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return (order[a.severity] ?? 2) - (order[b.severity] ?? 2);
  });

  return (
    <div className="results-area">
      <ScoreBar score={biasScore} biasCount={biases.length} inputLen={inputLen} />

      {sorted.length === 0 ? (
        <div className="empty">
          No strong bias signals detected. Consider a deeper review with AI mode.
        </div>
      ) : (
        <div className="results">
          {sorted.map((bias, i) => (
            <BiasCard key={i} bias={bias} />
          ))}
        </div>
      )}

      <p className="ai-note">
        Built on dual-process theory (Kahneman) + nudge framework (Thaler &
        Sunstein).
      </p>
    </div>
  );
}
