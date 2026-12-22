// GLSL for the document world. Colours are written directly in sRGB and match
// the tokens in app/globals.css.

const spinFn = /* glsl */ `
  vec3 spinAbout(vec3 p, vec3 c, float a) {
    float s = sin(a), k = cos(a);
    vec3 d = p - c;
    return c + vec3(k * d.x + s * d.z, d.y, -s * d.x + k * d.z);
  }
`

export const pageVertex = /* glsl */ `
  precision highp float;
  precision highp sampler2D;

  attribute float aId;
  attribute vec4 aRandom;

  uniform sampler2D uPos;
  uniform sampler2D uRot;
  uniform float uFrom, uTo, uMix, uTime, uStream, uSpin, uScan, uLit, uAspect, uPointerOn;
  uniform vec2 uPointer;
  uniform vec3 uCentre;
  uniform float uGap;

  varying vec2 vUv;
  varying float vLight, vDepth, vLit, vSeed, vEdge, vHover;

  ${spinFn}

  mat3 euler(vec3 r) {
    vec3 s = sin(r), c = cos(r);
    return mat3(c.z, s.z, 0., -s.z, c.z, 0., 0., 0., 1.)
         * mat3(c.y, 0., -s.y, 0., 1., 0., s.y, 0., c.y)
         * mat3(1., 0., 0., 0., c.x, s.x, 0., -s.x, c.x);
  }

  vec3 place(vec3 p, float row, float cluster) {
    if (row == 2.) p.x -= uStream;
    if (row == 4.) p = spinAbout(p, uCentre, uSpin);
    if (row == 5.) p = spinAbout(p, uCentre + vec3(cluster * uGap, 0., 0.), uSpin);
    return p;
  }

  void main() {
    int id = int(aId);
    vec4 a = texelFetch(uPos, ivec2(id, int(uFrom)), 0);
    vec4 b = texelFetch(uPos, ivec2(id, int(uTo)), 0);
    vec4 ra = texelFetch(uRot, ivec2(id, int(uFrom)), 0);
    vec4 rb = texelFetch(uRot, ivec2(id, int(uTo)), 0);

    // Pages leave one after another, not as a block
    float t = smoothstep(0., 1., clamp(uMix * 1.55 - aRandom.x * 0.55, 0., 1.));
    float loose = mix(uFrom < 2. ? 1. : 0.12, uTo < 2. ? 1. : 0.12, t);

    vec3 p = mix(place(a.xyz, uFrom, ra.w), place(b.xyz, uTo, rb.w), t);
    p += sin(t * 3.14159) * (aRandom.yzw - 0.5) * vec3(5., 5., 3.);
    p += loose * 0.45 * sin(uTime * 0.35 + aRandom.xyz * 40.);
    float scale = mix(a.w, b.w, t);

    vec3 r = mix(ra.xyz, rb.xyz, t);
    r += loose * 0.55 * sin(uTime * 0.28 + aRandom.zxy * 30.);
    mat3 m = euler(r);

    // A little curl, so they read as paper rather than tiles
    vec3 local = position;
    local.z += (local.y * local.y * 0.22 - local.x * local.y * 0.12) * (0.25 + loose);

    vec4 centre = projectionMatrix * modelViewMatrix * vec4(p, 1.);
    vec2 gap = centre.xy / max(centre.w, 0.001) - uPointer;
    gap.x *= uAspect;
    vHover = uPointerOn * smoothstep(0.34, 0.04, length(gap)) * step(0., centre.w);

    vec4 view = modelViewMatrix * vec4(p + m * local * scale * (1. + vHover * 0.12), 1.);
    gl_Position = projectionMatrix * view;

    vec3 n = m * normalize(vec3(local.y * 0.1, -local.y * 0.4, 1.));
    vLight = 0.5 + 0.5 * abs(dot(n, normalize(vec3(0.35, 0.55, 0.8))));
    vDepth = -view.z;
    vUv = uv;
    vSeed = aRandom.y * 91.7 + aRandom.z * 13.1;

    float marked = step(aRandom.w, ${'LIT_SHARE'});
    vLit = max(marked * uLit * smoothstep(0., 0.8, uScan - p.x), vHover * step(aRandom.x, 0.45));
    // Bright edge travelling with the scan, only while the wall is up
    float wall = (uFrom == 3. ? 1. - t : 0.) + (uTo == 3. ? t : 0.);
    vEdge = wall * exp(-abs(p.x - uScan) * 1.6);
  }
`

export const pageFragment = /* glsl */ `
  precision highp float;

  uniform float uBright, uFogNear, uFogFar;
  varying vec2 vUv;
  varying float vLight, vDepth, vLit, vSeed, vEdge, vHover;

  const vec3 NIGHT  = vec3(0.027, 0.071, 0.227);
  const vec3 SHADE  = vec3(0.115, 0.205, 0.530);
  const vec3 PAPER  = vec3(0.933, 0.949, 1.000);
  const vec3 MARKER = vec3(1.000, 0.890, 0.302);
  const vec3 INK    = vec3(0.180, 0.245, 0.480);

  float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

  void main() {
    // Lines of text, drawn procedurally: every page is different
    float rows = 17.;
    float line = vUv.y * rows;
    float row = floor(line);
    float f = fract(line);
    float h = hash(row + vSeed);
    bool title = row == 14.;
    float inBody = step(2., row) * step(row, 12.) * step(0.14, h);
    float end = title ? 0.5 : 0.52 + 0.36 * hash(row * 3.1 + vSeed);
    float across = step(0.12, vUv.x) * step(vUv.x, end);
    float stroke = title ? smoothstep(0.1, 0.2, f) * smoothstep(0.95, 0.85, f)
                         : smoothstep(0.26, 0.36, f) * smoothstep(0.76, 0.66, f);
    float ink = across * stroke * (title ? 1. : inBody);

    // Marked passage: two neighbouring lines
    float start = 4. + floor(hash(vSeed + 7.) * 6.);
    float mark = step(start, row) * step(row, start + 1.) * step(0.09, vUv.x) * step(vUv.x, end + 0.03);

    // Far away the lines would shimmer, so settle to a flat tone
    float far = smoothstep(0.35, 1.1, fwidth(line));
    ink = mix(ink, 0.22, far);
    mark = mix(mark, 0.55, far);

    float lit = clamp(vLit, 0., 1.);
    float bright = clamp(uBright + lit * 0.75 + vHover * 0.35 + vEdge * 0.3, 0., 1.);
    vec3 paper = mix(SHADE, PAPER, bright * vLight);
    paper = mix(paper, MARKER, mark * lit);
    vec3 col = mix(paper, mix(SHADE * 0.6, INK, bright), ink * 0.75);
    col = mix(col, MARKER, vEdge * 0.65);

    float fog = smoothstep(uFogNear, uFogFar, vDepth) * (1. - lit * 0.35);
    // Pages close to the lens fade instead of slamming past it
    fog = max(fog, 1. - smoothstep(0.8, 3.2, vDepth));
    gl_FragColor = vec4(mix(col, NIGHT, fog), 1.);
  }
`

export const linkVertex = /* glsl */ `
  attribute float aAlong, aSeed;
  attribute vec3 aCentre;
  uniform float uSpin;
  varying float vAlong, vSeed;
  ${spinFn}
  void main() {
    vAlong = aAlong;
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(spinAbout(position, aCentre, uSpin), 1.);
  }
`

export const linkFragment = /* glsl */ `
  precision highp float;
  uniform float uOpacity, uTime;
  varying float vAlong, vSeed;
  void main() {
    float head = fract(uTime * 0.22 + vSeed);
    float pulse = smoothstep(0.16, 0., abs(vAlong - head)) * step(vSeed, 0.45);
    vec3 col = mix(vec3(0.56, 0.66, 1.), vec3(1., 0.89, 0.302), pulse);
    float a = (0.55 + pulse * 0.45) * uOpacity;
    gl_FragColor = vec4(col, a);
  }
`

export const glowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv * 2. - 1.;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`

export const glowFragment = /* glsl */ `
  precision highp float;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv);
    float a = (exp(-d * 9.) * 0.95 + exp(-d * 3.2) * 0.35) * smoothstep(1., 0.6, d);
    gl_FragColor = vec4(mix(vec3(1., 0.89, 0.302), vec3(1.), exp(-d * 14.)), a * uOpacity);
  }
`
