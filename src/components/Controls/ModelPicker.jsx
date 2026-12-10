const COLLECTION_LABELS = {
  'sofa-collection': '1. Sofa Collection',
  'office-chair': '2. Office Chair',
  'dining-table': '3. Dining Table',
  'lighting-collection': '4. Lighting Collection',
  sneakers: '5. Sneakers',
  upload: 'Your uploads (dynamic)',
};

export default function ModelPicker({ models, value, onChange, disabled, loading }) {
  const groups = models.reduce((acc, m) => {
    const key = m.category || 'other';
    if (!acc[key]) acc[key] = [];
    acc[key].push(m);
    return acc;
  }, {});

  const order = ['upload', 'sofa-collection', 'office-chair', 'dining-table', 'lighting-collection', 'sneakers', 'other'];

  return (
    <label className="control">
      <span className="control-title">Catalog</span>
      <select
        className="model-select"
        disabled={disabled || loading}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="" disabled>
          {loading ? 'Loading…' : 'Select product…'}
        </option>
        {order
          .filter((cat) => groups[cat]?.length)
          .map((cat) => (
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