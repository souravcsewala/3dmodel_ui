import { useLayoutEffect, useMemo, useRef } from 'react';
import { Center, useGLTF } from '@react-three/drei';
import { Box3, Color, Vector3 } from 'three';

function applyWireframe(object, wireframe) {
  object.traverse((child) => {
    if (!child.isMesh) return;
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((mat) => {
      if (!mat) return;
      if (wireframe) {
        if (!mat.userData._wireBackup) {
          mat.userData._wireBackup = { wireframe: mat.wireframe };
        }
        mat.wireframe = true;
      } else if (mat.userData._wireBackup) {
        mat.wireframe = mat.userData._wireBackup.wireframe ?? false;
      } else {
        mat.wireframe = false;
      }
      mat.needsUpdate = true;
    });
  });
}

function applyMaterialTint(object, hex, strength = 0.35) {
  if (!hex) return;
  const tint = new Color(hex);
  object.traverse((child) => {
    if (!child.isMesh) return;
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((mat) => {
      if (!mat?.color) return;
      if (!mat.userData._baseColor) {
        mat.userData._baseColor = mat.color.clone();
      }
      mat.color.copy(mat.userData._baseColor).lerp(tint, strength);
      mat.needsUpdate = true;
    });
  });
}

function fitScale(object) {
  const box = new Box3().setFromObject(object);
  const size = new Vector3();
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z);
  return maxDim > 0 ? 2.2 / maxDim : 1;
}

export default function Model({
  url,
  wireframe,
  materialColor,
  onLoaded,
  onError,
  onDimensions,
}) {
  const { scene } = useGLTF(url);
  const reported = useRef(false);
  const onLoadedRef = useRef(onLoaded);
  const onErrorRef = useRef(onError);
  const onDimensionsRef = useRef(onDimensions);
  onLoadedRef.current = onLoaded;
  onErrorRef.current = onError;
  onDimensionsRef.current = onDimensions;

  const cloned = useMemo(() => scene.clone(true), [scene]);

  const scale = useMemo(() => fitScale(cloned), [cloned]);

  useLayoutEffect(() => {
    try {
      applyMaterialTint(cloned, materialColor);
      applyWireframe(cloned, wireframe);

      const box = new Box3().setFromObject(cloned);
      const size = new Vector3();
      box.getSize(size);
      const s = fitScale(cloned);
      onDimensionsRef.current?.({
        width: (size.x * s).toFixed(2),
        height: (size.y * s).toFixed(2),
        depth: (size.z * s).toFixed(2),
      });

      if (!reported.current) {
        reported.current = true;
        onLoadedRef.current?.();
      }
    } catch (e) {
      onErrorRef.current?.(e);
    }
  }, [cloned, wireframe, materialColor]);

  useLayoutEffect(() => {
    reported.current = false;
  }, [url]);

  if (!url) return null;

  return (
    <Center>
      <group scale={[scale, scale, scale]}>
        <primitive object={cloned} />
      </group>
    </Center>
  );
}