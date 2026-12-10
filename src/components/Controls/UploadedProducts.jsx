export default function UploadedProducts({ uploads, activeUrl, onSelect, loading }) {
  return (
    <div className="uploaded-products">
      <div className="section-head">
        <h3>Your uploads</h3>
        <span className="section-count">{loading ? '…' : uploads.length}</span>
      </div>
      {loading && <p className="muted">Loading uploads…</p>}
      {!loading && !uploads.length && (
        <p className="muted">Upload a GLB file — it appears here instantly on the live site.</p>
      )}
      {!loading && uploads.length > 0 && (
        <ul className="uploaded-list">
          {uploads.map((item) => (
            <li key={item.id || item.url}>
              <button
                type="button"
                className={`uploaded-item${activeUrl === item.url ? ' active' : ''}`}
                onClick={() => onSelect(item.url)}
              >
                <span className="uploaded-name">{item.name}</span>
                <span className="uploaded-meta">{(item.size / 1024 / 1024).toFixed(2)} MB · dynamic</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}