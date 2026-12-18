export type AlbumPalette = [string, string, string];

const DEFAULT_PALETTE: AlbumPalette = ['#ff2e93', '#a855f7', '#ef4444'];

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/** Boosts muted colors slightly so dark album art still produces a vivid edge glow. */
function boostColor(r: number, g: number, b: number): string {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === 0) return DEFAULT_PALETTE[0];
  const scale = max < 170 ? 210 / max : 1;
  const nr = Math.min(255, r * scale);
  const ng = Math.min(255, g * scale);
  const nb = Math.min(255, b * scale);
  // Push away from grey if saturation is low
  const avg = (nr + ng + nb) / 3;
  const satBoost = max - min < 40 ? 1.35 : 1.15;
  return rgbToHex(
    avg + (nr - avg) * satBoost,
    avg + (ng - avg) * satBoost,
    avg + (nb - avg) * satBoost,
  );
}

/** Extracts 3 dominant vibrant colors from a YouTube video's thumbnail. */
export function extractYouTubePalette(videoId?: string): Promise<AlbumPalette> {
  if (!videoId || typeof window === 'undefined') {
    return Promise.resolve(DEFAULT_PALETTE);
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;

    img.onload = () => {
      try {
        const size = 16;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(DEFAULT_PALETTE);

        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        // Bucket colors into 3x3x3 quantized bins weighted by saturation & brightness
        const bins = new Map<string, { r: number; g: number; b: number; weight: number }>();

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const lum = (r + g + b) / 3;
          const sat = max === 0 ? 0 : (max - min) / max;

          // Skip near-black, near-white, and washed-out light grey pixels
          if (lum < 25 || lum > 215) continue;
          if (sat < 0.22 && lum > 140) continue;

          const key = `${r >> 5}-${g >> 5}-${b >> 5}`;
          const weight = 1 + sat * 4;
          const prev = bins.get(key);
          if (prev) {
            prev.r += r * weight;
            prev.g += g * weight;
            prev.b += b * weight;
            prev.weight += weight;
          } else {
            bins.set(key, { r: r * weight, g: g * weight, b: b * weight, weight });
          }
        }

        const sorted = Array.from(bins.values()).sort((a, b) => b.weight - a.weight);
        if (sorted.length === 0) return resolve(DEFAULT_PALETTE);

        const pick = (idx: number) => {
          const bucket = sorted[idx % sorted.length];
          return boostColor(bucket.r / bucket.weight, bucket.g / bucket.weight, bucket.b / bucket.weight);
        };

        resolve([pick(0), pick(1), pick(2)]);
      } catch {
        resolve(DEFAULT_PALETTE);
      }
    };

    img.onerror = () => resolve(DEFAULT_PALETTE);
  });
}
