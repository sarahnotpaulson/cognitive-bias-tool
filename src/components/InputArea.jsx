export default function InputArea({ text, setText }) {
  return (
    <div className="input-area">
      <label htmlFor="audit-input">Your UX copy or survey text</label>
      <textarea
        id="audit-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. 'Most users upgrade to Pro. Don't miss out — limited spots available. How satisfied are you with our amazing service?'"
      />
    </div>
  );
}
