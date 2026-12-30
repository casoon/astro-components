#version 300 es
// Small architectural still life, ray marched. Rendered once by render-scenes.mjs; the site only
// ships the resulting WebP files.
precision highp float;
out vec4 color;
uniform vec2 size;
uniform vec3 eye, look;
uniform float fov;
uniform int mode;   // 0 day, 1 dusk, 2 line drawing, 3 monochrome study
uniform int scene;  // 0 courtyard, 1 still life

float box(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.); }
float cyl(vec3 p, float r, float h) { vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h); return min(max(d.x, d.y), 0.) + length(max(d, 0.)); }
float arch(vec3 p, float w, float h) { p.y -= h; float d = p.y > 0. ? length(p.xy) - w : abs(p.x) - w; return d; }
vec2 add(vec2 a, float d, float m) { return d < a.x ? vec2(d, m) : a; }

vec2 courtyard(vec3 p) {
  vec2 r = vec2(p.y, 1.);
  // Arcade: a wall with a row of arches.
  vec3 q = p - vec3(0., 1.75, -2.2);
  float wall = box(q, vec3(4.6, 1.75, .42));
  vec3 a = p - vec3(0., 0., -2.2);
  a.x -= 1.72 * clamp(round(a.x / 1.72), -2., 2.);
  wall = max(wall, -arch(a, .62, 1.75));
  r = add(r, wall, 2.);
  r = add(r, box(p - vec3(0., 3.62, -2.2), vec3(4.75, .09, .55)), 3.);
  r = add(r, box(p - vec3(0., 1.9, -5.2), vec3(4.9, 1.9, .2)), 4.);
  // Tower with a deep window.
  float t = box(p - vec3(3.55, 2.5, -.55), vec3(1.05, 2.5, 1.05));
  t = max(t, -box(p - vec3(3.3, 3.75, .5), vec3(.34, .6, .7)));
  t = max(t, -max(arch(p - vec3(3.3, 0., .5), .36, 1.35), abs(p.z - .5) - 1.2));
  r = add(r, t, 5.);
  // Stairs up to the wall on the left.
  vec3 s = p - vec3(-3.35, 0., .1);
  float st = 1e3;
  for (int i = 0; i < 7; i++) { float f = float(i); st = min(st, box(s - vec3(0., .1 + f * .1, -f * .26), vec3(1., .1 + f * .1, 1.75 - f * .26))); }
  r = add(r, st, 2.);
  // Basin with water, sphere and cone.
  float pool = max(box(p - vec3(.15, .08, 1.35), vec3(1.75, .16, 1.05)), -box(p - vec3(.15, .2, 1.35), vec3(1.6, .16, .9)));
  r = add(r, pool, 3.);
  r = add(r, box(p - vec3(.15, .06, 1.35), vec3(1.6, .08, .9)), 6.);
  r = add(r, length(p - vec3(-.95, .62, -.55)) - .62, 7.);
  r = add(r, cyl(p - vec3(1.1, 1.05, -.75), .16, 1.05), 5.);
  r = add(r, length(p - vec3(1.1, 2.3, -.75)) - .24, 8.);
  return r;
}
vec2 still(vec3 p) {
  vec2 r = vec2(p.y, 1.);
  r = add(r, p.z + 2.6, 4.);
  r = add(r, length(p - vec3(-.15, 1.62, 0.)) - .82, 7.);
  r = add(r, cyl(p - vec3(-.15, .4, 0.), .95, .4) - .01, 2.);
  float ar = max(box(p - vec3(1.75, 1.35, -.9), vec3(.95, 1.35, .3)), -arch(p - vec3(1.75, 0., -.9), .55, 1.45));
  r = add(r, ar, 2.);
  r = add(r, cyl(p - vec3(-1.95, 1.5, -.8), .3, 1.5), 2.);
  r = add(r, box(p - vec3(-1.95, 3.06, -.8), vec3(.44, .08, .44)), 2.);
  r = add(r, box(p - vec3(1.45, .3, .75), vec3(.3)), 8.);
  return r;
}
vec2 map(vec3 p) { return scene == 0 ? courtyard(p) : still(p); }
vec3 normal(vec3 p) { vec2 e = vec2(.0008, 0.); return normalize(vec3(map(p + e.xyy).x - map(p - e.xyy).x, map(p + e.yxy).x - map(p - e.yxy).x, map(p + e.yyx).x - map(p - e.yyx).x)); }
vec2 march(vec3 o, vec3 d) { float t = .02; for (int i = 0; i < 260; i++) { vec2 h = map(o + d * t); if (h.x < .0004 * t) return vec2(t, h.y); t += h.x * .82; if (t > 60.) break; } return vec2(-1.); }
float shadow(vec3 o, vec3 d, float k) { float r = 1., t = .012; for (int i = 0; i < 120; i++) { float h = map(o + d * t).x; r = min(r, k * h / t); t += clamp(h, .012, .3); if (r < .001 || t > 24.) break; } r = clamp(r, 0., 1.); return r * r * (3. - 2. * r); }
float ao(vec3 p, vec3 n) { float o = 0., s = 1.; for (int i = 1; i < 7; i++) { float h = .07 * float(i * i) * .5; o += (h - map(p + n * h).x) * s; s *= .62; } return clamp(1. - .95 * o, 0., 1.); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }

vec3 albedo(float m, vec3 p) {
  if (m < 1.5) return scene == 0 ? vec3(.74, .66, .56) : vec3(.55, .54, .52);
  if (m < 2.5) return vec3(.86, .80, .71);
  if (m < 3.5) return vec3(.80, .74, .66);
  if (m < 4.5) return scene == 0 ? vec3(.80, .47, .33) : vec3(.42, .42, .41);
  if (m < 5.5) return vec3(.79, .43, .29);
  if (m < 6.5) return vec3(.05, .26, .31);
  if (m < 7.5) return scene == 0 ? vec3(.03, .42, .50) : vec3(.88);
  return vec3(.93, .68, .27);
}
vec3 sky(vec3 d) {
  float h = clamp(d.y * 1.6 + .08, 0., 1.);
  if (mode == 1) return mix(vec3(.62, .30, .24), vec3(.045, .075, .17), pow(h, .42));
  return mix(vec3(.93, .87, .78), vec3(.36, .62, .74), pow(h, .7));
}
vec3 shade(vec3 o, vec3 d) {
  vec2 h = march(o, d);
  if (h.x < 0.) return sky(d);
  vec3 p = o + d * h.x, n = normal(p), c = albedo(h.y, p);
  float grain = noise(p.xz * 9. + p.y * 7.) * .5 + noise(p.xy * 31. + p.z * 17.) * .5;
  c *= .93 + .12 * grain;
  if (h.y < 1.5 && scene == 0) { vec2 g = abs(fract(p.xz / 1.15 + .5) - .5); c *= mix(.8, 1., smoothstep(.0, .014, min(g.x, g.y))); }
  float a = ao(p, n);
  vec3 col;
  if (mode == 1) {
    vec3 moon = normalize(vec3(-.5, .75, .45));
    col = c * (vec3(.10, .14, .26) * (.45 + .55 * n.y) * a + vec3(.16, .20, .34) * max(dot(n, moon), 0.) * shadow(p + n * .004, moon, 10.));
    for (int i = -2; i <= 2; i++) {
      vec3 l = vec3(1.72 * float(i), 1.35, -3.6) - p; float r = length(l); l /= r;
      col += c * vec3(1., .56, .22) * 3.1 / (1. + r * r * 1.1) * max(dot(n, l), 0.) * shadow(p + n * .004, l, 14.);
    }
    vec3 l = vec3(1.1, 2.3, -.75) - p; float r = length(l); l /= r;
    if (h.y > 7.5) col = vec3(1.5, 1.05, .55); else col += c * vec3(1., .66, .32) * 1.9 / (1. + r * r * 1.5) * max(dot(n, l), 0.);
  } else {
    vec3 sun = scene == 0 ? normalize(vec3(-.62, .62, .55)) : normalize(vec3(-.8, .72, .62));
    float s = max(dot(n, sun), 0.) * shadow(p + n * .004, sun, 26.);
    float amb = scene == 0 ? 1. : .55;
    col = c * (vec3(1.42, 1.18, .90) * s + amb * vec3(.34, .43, .54) * (.55 + .45 * n.y) * a + amb * vec3(.20, .14, .09) * max(-n.y * .5 + .5, 0.) * a);
    if (h.y > 6.5 && h.y < 7.5) col += pow(max(dot(reflect(d, n), sun), 0.), 48.) * .5 * s;
  }
  if (h.y > 5.5 && h.y < 6.5) return vec3(-p.x, -999., p.z) ;
  if (h.x > 10.) col = mix(col, sky(vec3(d.x, .0, d.z)), 1. - exp(-.02 * (h.x - 10.)));
  return col;
}
vec3 camera(vec2 uv) { vec3 f = normalize(look - eye), r = normalize(cross(f, vec3(0, 1, 0))), u = cross(r, f); return normalize(f + (uv.x * r + uv.y * u) * tan(fov * .5)); }
vec3 render(vec2 uv) {
  vec3 d = camera(uv), c = shade(eye, d);
  if (c.y < -900.) {
    // Water: one mirrored ray with small ripples.
    vec2 h = march(eye, d); vec3 p = eye + d * h.x;
    vec3 n = normalize(vec3((noise(p.xz * 7.) - .5) * .05, 1., (noise(p.xz * 7. + 40.) - .5) * .05));
    vec3 r = reflect(d, n); vec3 m = shade(p + n * .02, r);
    if (m.y < -900.) m = sky(r);
    float f = .18 + .82 * pow(1. - max(dot(-d, n), 0.), 3.);
    c = mix(mode == 1 ? vec3(.01, .035, .055) : vec3(.05, .28, .32), m, f);
  }
  return c;
}
vec4 id(vec2 uv) { vec3 d = camera(uv); vec2 h = march(eye, d); if (h.x < 0.) return vec4(0., 0., 0., 60.); return vec4(normal(eye + d * h.x), h.x + h.y * 3.); }
vec3 tone(vec3 c) { c *= mode == 3 ? .5 : mode == 1 ? .92 : .68; c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }

void main() {
  vec3 sum = vec3(0.);
  for (int i = 0; i < 9; i++) {
    vec2 o = (vec2(i % 3, i / 3) - 1.) / 3.;
    vec2 uv = (gl_FragCoord.xy + o - .5 * size) / size.y * 2.;
    if (mode == 2) {
      float e = 2.2 / size.y;
      vec4 a = id(uv), b = id(uv + vec2(e, 0)), c = id(uv + vec2(0, e));
      float line = max(step(.25, distance(a.xyz, b.xyz) + distance(a.xyz, c.xyz)), step(.24, a.w > 24. ? 0. : (abs(a.w - b.w) + abs(a.w - c.w)) * min(1., 9. / a.w)));
      vec2 g = abs(fract(uv * 6.) - .5);
      float grid = smoothstep(.494, .498, max(g.x, g.y));
      vec3 paper = mix(vec3(.957, .945, .918), vec3(.72, .80, .82), grid * .55);
      if (a.w < 59. && a.y < .5) paper *= .965;
      sum += mix(paper, vec3(.05, .20, .25), line * .88);
    } else {
      vec3 c = tone(render(uv));
      if (mode == 3) { float g = dot(c, vec3(.3, .59, .11)); c = vec3(smoothstep(.04, .92, g)); }
      sum += c;
    }
  }
  vec3 c = sum / 9.;
  if (mode != 2) { vec2 v = gl_FragCoord.xy / size - .5; c *= 1. - .35 * dot(v, v); c += (hash(gl_FragCoord.xy) - .5) * .012; }
  color = vec4(c, 1.);
}
