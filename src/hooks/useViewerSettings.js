import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchSettings, saveSettings } from '../api/client.js';
import { normalizeModelUrl, FALLBACK_CATALOG } from '../data/fallbackCatalog.js';

const DEFAULT_MODEL = FALLBACK_CATALOG[0].url;

const INITIAL = {
  backgroundColor: '#1a1a2e',
  wireframe: false,
  modelUrl: DEFAULT_MODEL,
  splitWireframe: false,
  materialColor: '#c9b8a6',
  lampIntensity: 1.2,
};

export function useViewerSettings() {
  const [settings, setSettings] = useState(INITIAL);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [lastSaved, setLastSaved] = useState(null);
  const saveTimer = useRef(null);
  const hydrated = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await fetchSettings();
        if (cancelled) return;
        setSettings((prev) => ({
          ...prev,
          backgroundColor: data.backgroundColor ?? prev.backgroundColor,
          wireframe: Boolean(data.wireframe),
          modelUrl: normalizeModelUrl(data.modelUrl || DEFAULT_MODEL),
          materialColor: data.materialColor || prev.materialColor,
          lampIntensity: data.lampIntensity ?? prev.lampIntensity,
        }));
        if (data.updatedAt) setLastSaved(new Date(data.updatedAt));
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) {
          setLoading(false);
          hydrated.current = true;
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async (next) => {
    setSaving(true);
    setError(null);
    try {
      const { data } = await saveSettings({
        viewerId: 'default',
        backgroundColor: next.backgroundColor,
        wireframe: next.wireframe,
        modelUrl: next.modelUrl === DEFAULT_MODEL ? null : next.modelUrl,
        materialColor: next.materialColor,
        lampIntensity: next.lampIntensity,
      });
      setLastSaved(data.updatedAt ? new Date(data.updatedAt) : new Date());
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }, []);

  useEffect(
    () => () => {
      clearTimeout(saveTimer.current);
    },
    []
  );

  const updateSettings = useCallback(
    (patch) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        if (hydrated.current) {
          clearTimeout(saveTimer.current);
          saveTimer.current = setTimeout(() => persist(next), 400);
        }
        return next;
      });
    },
    [persist]
  );

  const resetToDefault = useCallback(() => {
    updateSettings({
      modelUrl: DEFAULT_MODEL,
      wireframe: false,
      backgroundColor: '#1a1a2e',
      splitWireframe: false,
      materialColor: '#c9b8a6',
      lampIntensity: 1.2,
    });
  }, [updateSettings]);

  return {
    settings,
    loading,
    saving,
    error,
    lastSaved,
    updateSettings,
    resetToDefault,
    defaultModelUrl: DEFAULT_MODEL,
  };
}