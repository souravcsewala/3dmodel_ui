export default function BackgroundPicker({ value, onChange, disabled }) {
  return (
    <label className="control">
      <span className="control-title">Background</span>
      <input type="color" value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}