export default function ModelUpload({ onUpload, uploading, progress, disabled }) {
  return (
    <label className="control control-upload">
      <span className="control-title">Upload</span>
      <input
        type="file"
        accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
        disabled={disabled || uploading}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onUpload(file);
          e.target.value = '';
        }}
      />
      <span className={`btn btn-upload${uploading ? ' is-loading' : ''}`}>
        {uploading ? `Uploading ${progress}%` : '↑ Upload GLB'}
      </span>
    </label>
  );
}