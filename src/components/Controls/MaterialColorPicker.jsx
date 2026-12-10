export default function MaterialColorPicker({ label, value, onChange, disabled }) {
  return (
    <label className="control">
      <span className="control-title">{label}</span>
      <input type="color" value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}