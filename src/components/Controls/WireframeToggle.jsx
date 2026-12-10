export default function WireframeToggle({ wireframe, splitWireframe, onWireframeChange, onSplitChange, disabled }) {
  return (
  <div className="control-group">
    <label className="control control-check">
      <input
        type="checkbox"
        checked={wireframe}
        disabled={disabled || splitWireframe}
        onChange={(e) => onWireframeChange(e.target.checked)}
      />
      <span>Wireframe mode</span>
    </label>
    <label className="control control-check">
      <input
        type="checkbox"
        checked={splitWireframe}
        disabled={disabled}
        onChange={(e) => onSplitChange(e.target.checked)}
      />
      <span>Split view (shaded + wireframe)</span>
    </label>
  </div>
  );
}