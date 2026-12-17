import { SPOTS } from './data';
// place photo fractions on the cropped (object-fit: cover, 54% 50%) floor photo
export const fitSpots = (el) => {
  const w = el.clientWidth, h = el.clientHeight, k = Math.max(w / 1600, h / 1066), W = 1600 * k, H = 1066 * k, ox = (w - W) * .54, oy = (h - H) * .5;
  return SPOTS.map(([t, x, y]) => [t, ox + x * W, oy + y * H]).filter((s) => s[1] > 40 && s[1] < w - 40 && s[2] > 40 && s[2] < h - 20);
};
