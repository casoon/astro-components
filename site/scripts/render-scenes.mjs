/**
 * Renders the images of the examples (src/assets/scenes/) from scene.frag in headless Chromium,
 * so the site needs no third-party photos. Run by hand after changing the shader:
 *   node scripts/render-scenes.mjs [name]
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

// Playwright is a development dependency of the package next to site/.
const { chromium } = createRequire(new URL('../../package.json', import.meta.url))('@playwright/test');

const out = new URL('../src/assets/scenes/', import.meta.url);
const shader = readFileSync(new URL('./scene.frag', import.meta.url), 'utf8');
const [day, dusk, lines, mono] = [0, 1, 2, 3];
const front = { eye: [-1.6, 2.35, 9.2], look: [0.15, 1.75, -1], fov: 0.74 };
const wide = { width: 1600, height: 1000 };

const scenes = {
  'courtyard-lines': { ...wide, ...front, mode: lines },
  'courtyard-day': { ...wide, ...front, mode: day },
  'courtyard-dusk': { ...wide, ...front, mode: dusk },
  'arcade-day': { ...wide, eye: [-4.2, 1.5, 2.6], look: [1.2, 1.5, -2.4], fov: 0.86, mode: day },
  'arcade-dusk': { ...wide, eye: [-4.2, 1.5, 2.6], look: [1.2, 1.5, -2.4], fov: 0.86, mode: dusk },
  'basin-day': { ...wide, eye: [3.2, 3.6, 6.2], look: [-0.3, 0.5, -0.4], fov: 0.66, mode: day },
  'tower-day': { ...wide, eye: [-0.6, 1.2, 5.4], look: [3, 2.7, -1], fov: 0.8, mode: day },
  study: { ...wide, eye: [0.2, 1.75, 7.4], look: [0, 1.6, 0], fov: 0.56, mode: mono, scene: 1 },
};
for (let i = 0; i < 24; i++) {
  const angle = -0.62 + (1.24 * i) / 23;
  scenes[`orbit/${String(i + 1).padStart(2, '0')}`] = {
    width: 1200, height: 588, fov: 0.6, mode: day,
    eye: [0.2 + Math.sin(angle) * 10, 2.5, -1 + Math.cos(angle) * 10], look: [0.2, 1.65, -1],
  };
}

const browser = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu'] });
const page = await browser.newPage();
mkdirSync(new URL('orbit/', out), { recursive: true });
for (const [name, options] of Object.entries(scenes)) {
  if (process.argv[2] && !name.startsWith(process.argv[2])) continue;
  const data = await page.evaluate(async ({ shader, options }) => {
    const canvas = Object.assign(document.createElement('canvas'), { width: options.width, height: options.height });
    const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true });
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(p,0,1);}'],
      [gl.FRAGMENT_SHADER, shader],
    ]) {
      const part = gl.createShader(type);
      gl.shaderSource(part, source);
      gl.compileShader(part);
      if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(part));
      gl.attachShader(program, part);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    const at = (key) => gl.getUniformLocation(program, key);
    gl.uniform2f(at('size'), options.width, options.height);
    gl.uniform3f(at('eye'), ...options.eye);
    gl.uniform3f(at('look'), ...options.look);
    gl.uniform1f(at('fov'), options.fov);
    gl.uniform1i(at('mode'), options.mode);
    gl.uniform1i(at('scene'), options.scene ?? 0);
    // In tiles: one draw call for the whole picture trips the GPU watchdog.
    gl.enable(gl.SCISSOR_TEST);
    for (let y = 0; y < options.height; y += 100) {
      for (let x = 0; x < options.width; x += 200) {
        gl.scissor(x, y, 200, 100);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.finish();
      }
    }
    return canvas.toDataURL('image/webp', options.width < 1600 ? 0.72 : 0.84).split(',')[1];
  }, { shader, options });
  writeFileSync(new URL(`${name}.webp`, out), Buffer.from(data, 'base64'));
  console.log(name);
}
await browser.close();
