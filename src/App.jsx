import { useState } from "react";
import { BIAS_PATTERNS, EXAMPLES } from "./biasData";
import { runAIAudit } from "./aiAudit";
import Header from "./components/Header";
import ModeToggle from "./components/ModeToggle";
import InputArea from "./components/InputArea";
import ExamplePills from "./components/ExamplePills";
import ResultsArea from "./components/ResultsArea";

export default function App() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("rule");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function loadExample(key) {
    setText(EXAMPLES[key]);
    setResults(null);
    setError(null);
  }

  function clearAll() {
    setText("");
    setResults(null);
    setError(null);
  }

  function runRuleAudit(input) {
    const found = [];
    for (const bias of BIAS_PATTERNS) {
      const match = input.match(bias.pattern);
      if (match) found.push({ ...bias, matched: match[0] });
    }
    const severityScore = { high: 30, medium: 15, low: 5 };
    const rawScore = found.reduce((acc, b) => acc + (severityScore[b.severity] || 0), 0);
    const biasScore = Math.max(0, 100 - rawScore);
    return { biases: found, biasScore };
  }

  async function handleAudit() {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      if (mode === "rule") {
        const res = runRuleAudit(text);
        setResults({ ...res, inputLen: text.length });
      } else {
        const res = await runAIAudit(text);
        setResults({ ...res, inputLen: text.length });
      }
    } catch (err) {
      setError("Could not reach Claude API. Switch to Rule-based mode or check your API key.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-wrap">
      <Header />
      <ModeToggle mode={mode} setMode={setMode} />
      <InputArea text={text} setText={setText} />
      <ExamplePills loadExample={loadExample} />
      <div className="controls">
        <button className="btn-primary" onClick={handleAudit} disabled={loading || !text.trim()}>
          {loading ? "Analyzing..." : "Run audit"}
        </button>
        <button className="btn-secondary" onClick={clearAll}>Clear</button>
      </div>
      {error && <div className="error-msg">{error}</div>}
      {results && <ResultsArea results={results} />}
    </div>
  );
}
