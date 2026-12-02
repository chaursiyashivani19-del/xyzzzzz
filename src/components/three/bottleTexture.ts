import * as THREE from 'three';
import { Fragrance } from '@/data/fragrances';

const labelCache = new Map<string, THREE.CanvasTexture>();
let particleTexCache: THREE.CanvasTexture | null = null;
let mistTexCache: THREE.CanvasTexture | null = null;

export function createBottleLabelTexture(fragrance: Fragrance): THREE.CanvasTexture {
  const cached = labelCache.get(fragrance.id);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep matte obsidian plaque background
    const bgGrad = ctx.createLinearGradient(0, 0, 768, 1024);
    bgGrad.addColorStop(0, '#0c0c0f');
    bgGrad.addColorStop(0.5, '#070709');
    bgGrad.addColorStop(1, '#121216');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 768, 1024);

    // Subtle metallic border frame
    ctx.strokeStyle = 'rgba(220, 224, 232, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 712, 968);

    ctx.strokeStyle = 'rgba(220, 224, 232, 0.18)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, 684, 940);

    ctx.textAlign = 'center';

    // Top brand mark
    ctx.fillStyle = '#eceef2';
    ctx.font = '500 32px "Syne", sans-serif';
    ctx.fillText('N O C T I V È R E', 384, 150);

    ctx.fillStyle = '#8b8d96';
    ctx.font = '400 18px "JetBrains Mono", monospace';
    ctx.fillText('P A R I S   ·   A T E L I E R', 384, 195);

    // Thin divider
    ctx.strokeStyle = 'rgba(200, 203, 210, 0.32)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(220, 240);
    ctx.lineTo(548, 240);
    ctx.stroke();

    // Fragrance code
    ctx.fillStyle = '#a2a5ae';
    ctx.font = '400 22px "JetBrains Mono", monospace';
    ctx.fillText(fragrance.code, 384, 345);

    // Fragrance Name (wrap if long)
    ctx.fillStyle = '#ffffff';
    const words = fragrance.name.split(' ');
    if (fragrance.name.length > 13 && words.length > 1) {
      const mid = Math.ceil(words.length / 2);
      const line1 = words.slice(0, mid).join(' ');
      const line2 = words.slice(mid).join(' ');
      ctx.font = '400 58px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(line1, 384, 460);
      ctx.fillText(line2, 384, 532);
    } else {
      ctx.font = '400 62px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(fragrance.name, 384, 495);
    }

    // Concentration
    ctx.fillStyle = '#c8cbd2';
    ctx.font = '400 20px "JetBrains Mono", monospace';
    ctx.fillText(fragrance.concentration, 384, 650);

    ctx.fillStyle = '#7c7f87';
    ctx.font = '400 18px "JetBrains Mono", monospace';
    ctx.fillText(`OIL CONCENTRATION ${fragrance.oilPercentage}`, 384, 692);

    // Bottom divider
    ctx.beginPath();
    ctx.moveTo(240, 815);
    ctx.lineTo(528, 815);
    ctx.stroke();

    // Volume & Batch
    ctx.fillStyle = '#d4d6dc';
    ctx.font = '400 20px "JetBrains Mono", monospace';
    ctx.fillText('100 ML  ·  3.4 FL.OZ', 384, 875);

    ctx.fillStyle = '#6c6e76';
    ctx.font = '400 16px "JetBrains Mono", monospace';
    ctx.fillText(`BATCH ${fragrance.batchCode}`, 384, 915);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  labelCache.set(fragrance.id, tex);
  return tex;
}

export function createParticleSpriteTexture(): THREE.CanvasTexture {
  if (particleTexCache) return particleTexCache;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(220, 224, 232, 0.7)');
    grad.addColorStop(0.65, 'rgba(140, 145, 155, 0.15)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  particleTexCache = tex;
  return tex;
}

export function createMistTexture(): THREE.CanvasTexture {
  if (mistTexCache) return mistTexCache;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 10, 256, 256, 256);
    grad.addColorStop(0, 'rgba(195, 200, 212, 0.22)');
    grad.addColorStop(0.45, 'rgba(110, 115, 128, 0.09)');
    grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  mistTexCache = tex;
  return tex;
}
