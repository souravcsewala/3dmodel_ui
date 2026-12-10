export default function LampIntensity({ value, onChange, disabled }) {
  return (
    <label className="control control-range">
      <span className="control-title">Lamp glow intensity</span>
      <input
        type="range"
        min={0}
        max={3}
        step={0.1}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="range-value">{value.toFixed(1)}</span>
    </label>
  );
}