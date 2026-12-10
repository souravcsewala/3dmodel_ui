export default function UploadedProducts({ uploads, activeUrl, onSelect, onDelete, deletingUrl, loading }) {
  return (
    <div className="uploaded-products">
      <div className="section-head">
        <h3>Your uploads</h3>
        <span className="section-count">{loading ? '…' : uploads.length}</span>
      </div>
      {loading && <p className="muted">Loading uploads…</p>}
      {!loading && !uploads.length && (
        <div className="upload-callout">
          <p className="upload-callout-title">Upload your file</p>
          <p className="muted">Use Upload in the toolbar — your models list here. Demos are in the Demo dropdown.</p>
        </div>
      )}
      {!loading && uploads.length > 0 && (
        <ul className="uploaded-list">
          {uploads.map((item) => {
            const isDeleting = deletingUrl === item.url;
            return (
              <li key={item.id || item.url} className="uploaded-row">
                <button
                  type="button"
                  className={`uploaded-item${activeUrl === item.url ? ' active' : ''}`}
                  onClick={() => onSelect(item.url)}
                  disabled={isDeleting}
                >
                  <span className="uploaded-name">{item.name}</span>
                  <span className="uploaded-meta">
                    {item.size ? `${(item.size / 1024 / 1024).toFixed(2)} MB` : 'Upload'}
                  </span>
                </button>
                <button
                  type="button"
                  className="btn-upload-delete"
                  aria-label={`Delete ${item.name}`}
                  title="Delete upload"
                  disabled={isDeleting || !onDelete}
                  onClick={() => onDelete(item)}
                >
                  {isDeleting ? '…' : '×'}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}