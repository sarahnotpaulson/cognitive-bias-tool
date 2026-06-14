const EXAMPLES = [
  { key: "onboarding", label: "Onboarding flow" },
  { key: "survey", label: "Survey questions" },
  { key: "pricing", label: "Pricing page" },
  { key: "checkout", label: "Checkout copy" },
];

export default function ExamplePills({ loadExample }) {
  return (
    <div className="examples-wrap">
      <span className="examples-label">Try an example:</span>
      <div className="examples">
        {EXAMPLES.map(({ key, label }) => (
          <button key={key} className="ex-btn" onClick={() => loadExample(key)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
