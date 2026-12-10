const COLLECTION_LABELS = {
  'sofa-collection': 'Sofa collection',
  'office-chair': 'Office chair',
  'dining-table': 'Dining table',
  'lighting-collection': 'Lighting',
  sneakers: 'Sneakers',
};

const DEMO_ORDER = [
  'sofa-collection',
  'office-chair',
  'dining-table',
  'lighting-collection',
  'sneakers',
  'other',
];

export default function ModelPicker({ models, value, onChange, disabled, loading }) {
  const groups = models.reduce((acc, m) => {
    const key = m.category || 'other';
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  const selectValue = models.some((m) => m.url === value) ? value : '';

  return (
    <label className="control">
      <span className="control-title">Demo</span>
      <select
        className="model-select demo-select"
        disabled={disabled || loading}
        value={selectValue}
        onChange={(e) => {
          if (e.target.value) onChange(e.target.value);
        }}
      >
        <option value="">{loading ? 'Loading demos…' : 'Try a demo product…'}</option>
        {DEMO_ORDER.filter((cat) => groups[cat]?.length).map((cat) => (
          <optgroup key={cat} label={COLLECTION_LABELS[cat] || cat}>
            {groups[cat].map((m) => (
              <option key={`${m.source}-${m.id || m.filename}`} value={m.url}>
                {m.name || m.originalName || m.filename}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}