const FINISHES = [
  { id: 'oak', label: 'Natural oak', color: '#c4a574' },
  { id: 'walnut', label: 'Walnut', color: '#5c4033' },
  { id: 'espresso', label: 'Espresso', color: '#3d2314' },
  { id: 'whitewash', label: 'Whitewash', color: '#e8dcc8' },
];

export default function WoodFinishPicker({ value, onChange, disabled }) {
  return (
    <div className="control">
      <span className="control-title">Wood finish</span>
      <div className="finish-row">
        {FINISHES.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`finish-swatch${value === f.color ? ' active' : ''}`}
            style={{ background: f.color }}
            title={f.label}
            disabled={disabled}
            onClick={() => onChange(f.color)}
          />
        ))}
      </div>
    </div>
  );
}