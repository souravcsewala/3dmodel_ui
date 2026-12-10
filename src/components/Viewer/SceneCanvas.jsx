import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Html, OrbitControls } from '@react-three/drei';
import { resolveModelLoadUrl } from '../../data/fallbackCatalog.js';
import Lights from './Lights.jsx';
import Model from './Model.jsx';

function FallbackLoader() {
  return (
    <Html center>
      <div className="canvas-loader">Loading 3D model…</div>
    </Html>
  );
}

function ViewerCanvas({
  modelUrl,
  backgroundColor,
  wireframe,
  materialColor,
  lampIntensity,
  showLampLight,
  onModelLoaded,
  onModelError,
  onDimensions,
}) {
  if (!modelUrl) {
    return (
      <div className="viewer-empty">
        <p className="viewer-empty-title">No model loaded</p>
        <p className="viewer-empty-hint">Upload your GLB or choose a demo from the toolbar.</p>
      </div>
    );
  }

  const loadUrl = resolveModelLoadUrl(modelUrl);

  return (
    <Canvas
      camera={{ position: [0, 1.1, 3.2], fov: 42 }}
      gl={{ antialias: true, alpha: false }}
      style={{ width: '100%', height: '100%', display: 'block', background: backgroundColor }}
      onCreated={({ gl }) => {
        gl.setClearColor(backgroundColor);
      }}
    >
      <color attach="background" args={[backgroundColor]} />
      <Lights />
      <Environment preset="studio" environmentIntensity={0.85} />
      {showLampLight && (
        <pointLight position={[0, 1.4, 0.6]} intensity={lampIntensity} color="#ffe9b8" distance={8} />
      )}
      <Suspense fallback={<FallbackLoader />}>
        <Model
          key={loadUrl}
          url={loadUrl}
          wireframe={wireframe}
          materialColor={materialColor}
          onLoaded={onModelLoaded}
          onError={onModelError}
          onDimensions={onDimensions}
        />
      </Suspense>
      <ContactShadows position={[0, -0.85, 0]} opacity={0.45} scale={10} blur={2.5} />
      <OrbitControls makeDefault enableDamping dampingFactor={0.08} minDistance={1} maxDistance={12} />
    </Canvas>
  );
}

export default function SceneCanvas({
  modelUrl,
  backgroundColor,
  wireframe,
  splitWireframe,
  materialColor,
  lampIntensity,
  productType,
  onModelLoaded,
  onModelError,
  onDimensions,
}) {
  const showLampLight = productType === 'lighting';

  if (splitWireframe) {
    return (
      <div className="viewer-split">
        <div className="viewer-pane">
          <span className="viewer-label">Shaded · 360° orbit</span>
          <ViewerCanvas
            modelUrl={modelUrl}
            backgroundColor={backgroundColor}
            wireframe={false}
            materialColor={materialColor}
            lampIntensity={lampIntensity}
            showLampLight={showLampLight}
            onModelLoaded={onModelLoaded}
            onModelError={onModelError}
            onDimensions={onDimensions}
          />
        </div>
        <div className="viewer-pane">
          <span className="viewer-label">Wireframe mesh</span>
          <ViewerCanvas
            modelUrl={modelUrl}
            backgroundColor={backgroundColor}
            wireframe
            materialColor={materialColor}
            lampIntensity={lampIntensity}
            showLampLight={showLampLight}
            onModelLoaded={onModelLoaded}
            onModelError={onModelError}
            onDimensions={onDimensions}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="viewer-single">
      <ViewerCanvas
        modelUrl={modelUrl}
        backgroundColor={backgroundColor}
        wireframe={wireframe}
        materialColor={materialColor}
        lampIntensity={lampIntensity}
        showLampLight={showLampLight}
        onModelLoaded={onModelLoaded}
        onModelError={onModelError}
        onDimensions={onDimensions}
      />
    </div>
  );
}