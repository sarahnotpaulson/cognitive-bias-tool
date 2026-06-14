export default function ModeToggle({ mode, setMode }) {
  return (
    <div className="mode-toggle">
      <button
        className={`mode-btn ${mode === "rule" ? "active" : ""}`}
        onClick={() => setMode("rule")}
      >
        Rule-based
      </button>
      <button
        className={`mode-btn ${mode === "ai" ? "active" : ""}`}
        onClick={() => setMode("ai")}
      >
        AI-powered (Claude)
      </button>
    </div>
  );
}
