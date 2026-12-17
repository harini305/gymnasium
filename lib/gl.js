// One full-screen triangle and a fragment shader. Used by the hero light and the pad dent.
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
export function quad(canvas, fs) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return null;
  const pr = gl.createProgram();
  for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(t); gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(sh)); return null; }
    gl.attachShader(pr, sh);
  }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const loc = {}, u = (n) => (loc[n] ??= gl.getUniformLocation(pr, n));
  return {
    gl, set: (n, ...x) => gl['uniform' + x.length + 'f'](u(n), ...x),
    tex(img) {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      for (const [p, q] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, q);
      return t;
    },
    bind(t, unit, name) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u(name), unit); },
    size() {
      const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
      if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, canvas.width, canvas.height); return [canvas.width, canvas.height];
    },
    draw: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
  };
}
// object-fit: cover as [scaleX, scaleY, offsetX, offsetY] in image space
export const cover = (w, h, iw, ih, fx, fy) => { const r = w / h, i = iw / ih, sx = r < i ? r / i : 1, sy = r < i ? 1 : i / r; return [sx, sy, (1 - sx) * fx, (1 - sy) * fy]; };
// Reuses the file an <img> on the page already downloaded, so the effect never fetches a second copy.
export const same = async (el) => { if (!(el.complete && el.naturalWidth)) await new Promise((ok, no) => { el.addEventListener('load', ok, { once: true }); el.addEventListener('error', no, { once: true }); }); return load(el.currentSrc || el.src); };
export const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
