export default function ProductInfo({ product, dimensions }) {
  if (!product) {
    return (
      <div className="product-info">
        <p className="muted">Select a product to see details and dimensions.</p>
      </div>
    );
  }

  const isUpload = product.source === 'upload' || product.productType === 'custom';

  return (
    <div className="product-info">
      <div className="product-badges">
        <span className="badge">{product.collection || 'Catalog'}</span>
        {isUpload && <span className="badge badge-accent">Dynamic upload</span>}
      </div>
      <h2 className="product-title">{product.name}</h2>
      {product.features?.length > 0 && (
        <ul className="feature-list">
          {product.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
      {dimensions && (
        <div className="dims-card">
          <span className="dims-label">Dimensions (W × H × D)</span>
          <strong className="dims-value">
            {dimensions.width}m × {dimensions.height}m × {dimensions.depth}m
          </strong>
        </div>
      )}
    </div>
  );
}