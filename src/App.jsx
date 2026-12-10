import { useCallback, useEffect, useMemo, useState } from 'react';
import AppLayout from './components/Layout/AppLayout.jsx';
import SceneCanvas from './components/Viewer/SceneCanvas.jsx';
import ViewerErrorBoundary from './components/Viewer/ViewerErrorBoundary.jsx';
import ModelUpload from './components/Controls/ModelUpload.jsx';
import BackgroundPicker from './components/Controls/BackgroundPicker.jsx';
import WireframeToggle from './components/Controls/WireframeToggle.jsx';
import ModelPicker from './components/Controls/ModelPicker.jsx';
import MaterialColorPicker from './components/Controls/MaterialColorPicker.jsx';
import WoodFinishPicker from './components/Controls/WoodFinishPicker.jsx';
import LampIntensity from './components/Controls/LampIntensity.jsx';
import ProductInfo from './components/Controls/ProductInfo.jsx';
import UploadedProducts from './components/Controls/UploadedProducts.jsx';
import { useViewerSettings } from './hooks/useViewerSettings.js';
import { useTheme } from './hooks/useTheme.js';
import ThemeToggle from './components/Controls/ThemeToggle.jsx';
import { deleteUploadedModel, fetchModelList, uploadModel } from './api/client.js';
import { FALLBACK_CATALOG, mapCatalogItem, normalizeModelUrl } from './data/fallbackCatalog.js';

async function loadCatalog() {
  const { data } = await fetchModelList();
  return (data || []).map(mapCatalogItem);
}

export default function App() {
  const { theme, setTheme } = useTheme();
  const { settings, loading, saving, error, lastSaved, updateSettings, resetToDefault, defaultModelUrl } =
    useViewerSettings();
  const [uploading, setUploading] = useState(false);
  const [deletingUrl, setDeletingUrl] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [modelLoading, setModelLoading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [catalog, setCatalog] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [dimensions, setDimensions] = useState(null);

  const refreshCatalog = useCallback(async () => {
    try {
      const list = await loadCatalog();
      setCatalog(list);
    } catch {
      setCatalog(FALLBACK_CATALOG.map(mapCatalogItem));
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await loadCatalog();
        if (!cancelled) setCatalog(list);
      } catch {
        if (!cancelled) setCatalog(FALLBACK_CATALOG.map(mapCatalogItem));
      } finally {
        if (!cancelled) setCatalogLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const userUploads = useMemo(
    () => catalog.filter((m) => m.source === 'upload' || m.category === 'upload'),
    [catalog]
  );

  const demoProducts = useMemo(
    () => catalog.filter((m) => m.source !== 'upload' && m.category !== 'upload'),
    [catalog]
  );

  const activeProduct = useMemo(() => {
    const found = catalog.find((m) => m.url === settings.modelUrl);
    if (found) return found;
    if (settings.modelUrl?.startsWith('/uploads/')) {
      return {
        name: settings.modelUrl.split('/').pop(),
        collection: 'Your Uploads',
        productType: 'custom',
        source: 'upload',
        features: ['User upload', 'Dynamic server file'],
      };
    }
    return null;
  }, [catalog, settings.modelUrl]);

  const productType = useMemo(() => {
    if (!settings.modelUrl) return null;
    if (activeProduct?.productType) return activeProduct.productType;
    if (settings.modelUrl?.startsWith('/uploads/')) return 'custom';
    return 'sofa';
  }, [activeProduct, settings.modelUrl]);

  const selectModel = useCallback(
    (modelUrl) => {
      if (!modelUrl) return;
      setModelLoading(true);
      setDimensions(null);
      updateSettings({ modelUrl: normalizeModelUrl(modelUrl) });
    },
    [updateSettings]
  );

  const handleUpload = useCallback(
    async (file) => {
      setUploading(true);
      setUploadProgress(0);
      setUploadError(null);
      try {
        const { data } = await uploadModel(file, setUploadProgress);
        const item = mapCatalogItem(data);
        setCatalog((prev) => [item, ...prev.filter((m) => m.url !== item.url)]);
        setModelLoading(true);
        updateSettings({ modelUrl: item.url });
        await refreshCatalog();
      } catch (e) {
        setUploadError(e.message);
      } finally {
        setUploading(false);
      }
    },
    [updateSettings, refreshCatalog]
  );

  const handleDeleteUpload = useCallback(
    async (item) => {
      const filename = item.filename || item.url?.split('/').pop();
      if (!filename) return;
      const label = item.name || filename;
      if (!window.confirm(`Delete "${label}" from your uploads?`)) return;

      setUploadError(null);
      setDeletingUrl(item.url);
      try {
        await deleteUploadedModel(filename);
        if (settings.modelUrl === item.url) {
          setModelLoading(true);
          updateSettings({ modelUrl: defaultModelUrl });
        }
        setCatalog((prev) => prev.filter((m) => m.url !== item.url));
        await refreshCatalog();
      } catch (e) {
        setUploadError(e.message);
      } finally {
        setDeletingUrl(null);
      }
    },
    [settings.modelUrl, defaultModelUrl, updateSettings, refreshCatalog]
  );

  const productControls = (
    <>
      {productType &&
        (productType === 'custom' ||
          productType === 'sofa' ||
          productType === 'chair' ||
          productType === 'sneaker') && (
        <MaterialColorPicker
          label={
            productType === 'custom'
              ? 'Upload tint'
              : productType === 'sneaker'
                ? 'Sneaker color'
                : productType === 'chair'
                  ? 'Material color'
                  : 'Fabric color'
          }
          value={settings.materialColor}
          disabled={loading}
          onChange={(materialColor) => updateSettings({ materialColor })}
        />
      )}
      {productType && productType === 'table' && (
        <WoodFinishPicker
          value={settings.materialColor}
          disabled={loading}
          onChange={(materialColor) => updateSettings({ materialColor })}
        />
      )}
      {productType && productType === 'lighting' && (
        <>
          <MaterialColorPicker
            label="Lamp material tint"
            value={settings.materialColor}
            disabled={loading}
            onChange={(materialColor) => updateSettings({ materialColor })}
          />
          <LampIntensity
            value={settings.lampIntensity}
            disabled={loading}
            onChange={(lampIntensity) => updateSettings({ lampIntensity })}
          />
        </>
      )}
    </>
  );

  const toolbar = (
    <div className="toolbar">
      <div className="toolbar-group">
        <span className="toolbar-group-label">Models</span>
        <div className="toolbar-group-items">
          <ModelUpload onUpload={handleUpload} uploading={uploading} progress={uploadProgress} disabled={loading} />
          <ModelPicker
            models={demoProducts}
            value={settings.modelUrl}
            loading={catalogLoading}
            disabled={loading}
            onChange={selectModel}
          />
        </div>
      </div>
      <div className="toolbar-group">
        <span className="toolbar-group-label">Customize</span>
        <div className="toolbar-group-items">{productControls}</div>
      </div>
      <div className="toolbar-group">
        <span className="toolbar-group-label">Scene</span>
        <div className="toolbar-group-items">
          <BackgroundPicker
            value={settings.backgroundColor}
            onChange={(backgroundColor) => updateSettings({ backgroundColor })}
            disabled={loading}
          />
          <WireframeToggle
            wireframe={settings.wireframe}
            splitWireframe={settings.splitWireframe}
            onWireframeChange={(wireframe) => updateSettings({ wireframe })}
            onSplitChange={(splitWireframe) =>
              updateSettings({ splitWireframe, wireframe: splitWireframe ? false : settings.wireframe })
            }
            disabled={loading}
          />
          <button type="button" className="btn btn-ghost" onClick={resetToDefault} disabled={loading}>
            Reset
          </button>
          <label className="control theme-control">
            <span className="control-title">Theme</span>
            <ThemeToggle theme={theme} onChange={setTheme} disabled={loading} />
          </label>
        </div>
      </div>
    </div>
  );

  const status = (
    <div className="status-bar">
      <div className="status-pill">
        <span className="status-label">Active</span>
        <strong>{activeProduct?.name || settings.modelUrl?.split('/').pop() || 'Upload or demo'}</strong>
        {productType === 'custom' && <span className="mini-badge">Upload</span>}
      </div>
      <div className="status-pill status-pill-muted">
        {modelLoading ? 'Loading model…' : loading ? 'Syncing settings…' : saving ? 'Saving…' : 'Ready'}
      </div>
      {lastSaved && (
        <div className="status-pill status-pill-muted">Saved {lastSaved.toLocaleString()}</div>
      )}
      {(error || uploadError) && <div className="status-pill status-pill-error">{uploadError || error}</div>}
    </div>
  );

  return (
    <AppLayout
      theme={theme}
      onThemeChange={setTheme}
      toolbar={toolbar}
      sidebar={
        <>
          <UploadedProducts
            uploads={userUploads}
            activeUrl={settings.modelUrl}
            loading={catalogLoading}
            onSelect={selectModel}
            onDelete={handleDeleteUpload}
            deletingUrl={deletingUrl}
          />
          <ProductInfo product={activeProduct} dimensions={dimensions} />
        </>
      }
      viewer={
        <ViewerErrorBoundary key={settings.modelUrl || 'empty'}>
          <SceneCanvas
            modelUrl={settings.modelUrl}
            backgroundColor={settings.backgroundColor}
            wireframe={settings.wireframe}
            splitWireframe={settings.splitWireframe}
            materialColor={settings.materialColor}
            lampIntensity={settings.lampIntensity}
            productType={productType}
            onModelLoaded={() => setModelLoading(false)}
            onModelError={() => setModelLoading(false)}
            onDimensions={setDimensions}
          />
        </ViewerErrorBoundary>
      }
      status={status}
    />
  );
}