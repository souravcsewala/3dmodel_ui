import { getApiBaseUrl } from '../config.js';

/** Used when /api/models is unavailable — paths match public/models/library */
export const FALLBACK_CATALOG = [
  { id: 'sofa-beige', name: 'Beige Three-Seat Sofa', category: 'sofa-collection', productType: 'sofa', collection: 'Sofa Collection', url: '/models/library/sofa-beige-three-seat.glb', features: ['360° viewing', 'Fabric color change'] },
  { id: 'sofa-blue', name: 'Blue Velvet Sofa', category: 'sofa-collection', productType: 'sofa', collection: 'Sofa Collection', url: '/models/library/sofa-blue-velvet.glb', features: ['360° viewing', 'Fabric color change'] },
  { id: 'sofa-black', name: 'Black Leather Sofa', category: 'sofa-collection', productType: 'sofa', collection: 'Sofa Collection', url: '/models/library/sofa-black-leather.glb', features: ['360° viewing', 'Fabric color change'] },
  { id: 'chair-executive', name: 'Executive Leather Chair', category: 'office-chair', productType: 'chair', collection: 'Office Chair', url: '/models/library/office-chair-executive.glb', features: ['Orbit angles', 'Material customization', 'Wireframe mesh view'] },
  { id: 'chair-desk', name: 'Office Desk Chair', category: 'office-chair', productType: 'chair', collection: 'Office Chair', url: '/models/library/office-chair-desk.glb', features: ['Orbit angles', 'Material customization', 'Wireframe mesh view'] },
  { id: 'table-oak', name: 'Oak Dining Table', category: 'dining-table', productType: 'table', collection: 'Dining Table', url: '/models/library/dining-table-oak.glb', features: ['Wood finish presets', 'Product dimensions'] },
  { id: 'table-marble', name: 'Marble Dining Table', category: 'dining-table', productType: 'table', collection: 'Dining Table', url: '/models/library/dining-table-marble.glb', features: ['Wood finish presets', 'Product dimensions'] },
  { id: 'lamp-bedside', name: 'Bedside Table Lamp', category: 'lighting-collection', productType: 'lighting', collection: 'Lighting Collection', url: '/models/library/lighting-bedside-lamp.glb', features: ['Lamp materials', 'Lighting intensity preview'] },
  { id: 'lamp-iridescent', name: 'Iridescence Lamp', category: 'lighting-collection', productType: 'lighting', collection: 'Lighting Collection', url: '/models/library/lighting-iridescence-lamp.glb', features: ['Lamp materials', 'Lighting intensity preview'] },
  { id: 'sneaker-white', name: 'White Leather Sneaker', category: 'sneakers', productType: 'sneaker', collection: 'Sneakers', url: '/models/library/sneaker-white-leather.glb', features: ['Color customization', 'Texture detail', '360° product view'] },
  { id: 'sneaker-hightop', name: 'High Top Basketball Sneaker', category: 'sneakers', productType: 'sneaker', collection: 'Sneakers', url: '/models/library/sneaker-high-top.glb', features: ['Color customization', 'Texture detail', '360° product view'] },
];

export function normalizeModelUrl(url) {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) {
    try {
      const path = new URL(url).pathname;
      if (path.startsWith('/uploads/') || path.startsWith('/models/')) return path;
    } catch {
      /* keep url */
    }
  }
  // User uploads stay as /uploads/... in settings (served from API host when live)
  if (url.startsWith('/uploads/') && !url.includes('/uploads/library')) {
    return url;
  }
  return url.replace(/^\/uploads\/library\//, '/models/library/');
}

/** Absolute URL for GLTF loader — uploads hit API, library GLBs stay on the UI origin. */
export function resolveModelLoadUrl(url) {
  const normalized = normalizeModelUrl(url);
  if (!normalized) return normalized;
  if (/^https?:\/\//i.test(normalized)) return normalized;
  if (normalized.startsWith('/uploads/') && !normalized.includes('/uploads/library')) {
    const base = getApiBaseUrl();
    return base ? `${base}${normalized}` : normalized;
  }
  return normalized;
}

export function mapCatalogItem(m) {
  if (!m) return m;
  const isUpload = m.source === 'upload' || m.category === 'upload';
  return {
    ...m,
    url: isUpload ? m.url : normalizeModelUrl(m.url),
    productType: m.productType || (isUpload ? 'custom' : 'sofa'),
    collection: m.collection || (isUpload ? 'Your Uploads' : m.collection),
    features: m.features || (isUpload ? ['User upload', 'Live on site'] : []),
  };
}