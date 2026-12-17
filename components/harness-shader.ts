/**
 * The light-ground grade for the harness orb.
 *
 * Source: the owner-supplied "Harness Orb on White" reference
 * (public/videos/Harness Orb on White.zip). The video inside that zip is
 * byte-identical to the one we already ship — the zip is a *technique*, not a
 * new asset. It re-grades the same footage for paper with a WebGL shader:
 * luminance drives an alpha and a cool→warm ramp, with a lit core, filaments,
 * rims and a pulse painted over the middle.
 *
 * Two deviations from the reference, both to make it work inside our component
 * rather than a full-viewport demo:
 *   · `tex` remaps the texture lookup, so the square crop can read the centre
 *     450px of the 800×450 frame.
 *   · `asp` and `rs` replace the hardcoded 1.78 aspect. Every radius threshold
 *     below is authored in the WIDE frame's coordinates, so rather than scale
 *     ~20 of them for the square crop, `rs` scales `rc` itself and they all
 *     stay valid.
 *
 * Third deviation, 2026-10-28: the reference filled a viewport, so painting
 * its own opaque background cost nothing. Inside the page it did: the canvas
 * punched a flat rectangle of --bg through the woven-ring backdrop behind it,
 * which the light theme showed as a pale box with hard edges around the orb.
 * The final line now emits PREMULTIPLIED ALPHA (`vec4(c*a, a)`) into a
 * transparent canvas, so whatever is actually behind the element composites
 * through. The `bg` uniform is left in place but unused — nothing reads it, and
 * removing it would mean re-deriving the alpha ramp the grade was tuned with.
 */

export const HARNESS_VERT =
  'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'

export const HARNESS_FRAG = `precision highp float;varying vec2 u;uniform sampler2D t;uniform vec3 bg;uniform float ink,vib,haze,T,asp,rs;uniform vec2 tex;
vec3 ramp(float x,vec3 a,vec3 b,vec3 c,vec3 d){x=clamp(x,0.,1.)*3.;return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):mix(c,d,x-2.);}
void main(){vec2 uv=vec2(tex.x+u.x*tex.y,u.y);vec3 s=texture2D(t,uv).rgb;float m=max(max(s.r,s.g),s.b);float mn=min(min(s.r,s.g),s.b);
  float a=clamp(pow(m,haze)*1.35,0.,1.);a*=1.-smoothstep(.85,.87,uv.x)*smoothstep(.76,.78,uv.y);
  vec3 n=s/max(m,1e-4);float w=smoothstep(.05,.45,n.r-n.b);float hot=smoothstep(.55,.95,mn/max(m,1e-4))*smoothstep(.6,.95,m);
  float k=clamp(pow(m,.7)*ink,0.,1.);
  vec3 cool=ramp(k,vec3(.50,.88,.86),vec3(.0,.68,.72),vec3(.0,.47,.55),vec3(.02,.28,.38));
  vec3 warm=ramp(k,vec3(1.,.86,.62),vec3(.98,.70,.45),vec3(.92,.54,.34),vec3(.80,.42,.28));
  vec2 q=(u-.5)*vec2(asp,1.)*rs;float rc=length(q);
  float core=1.-smoothstep(.16,.24,rc);float hw=max(w,core*smoothstep(.35,.75,mn/max(m,1e-4))*smoothstep(.45,.8,m));hot*=core;vec3 c=mix(cool,warm,hw);c=mix(c,vec3(1.,.84,.62),hot*.45);
  float ang=atan(q.y,q.x);
  float cr=1.-smoothstep(.13,.15,rc);float lum=clamp(m*1.25,0.,1.);
  float R=.135;float rr=clamp(rc/R,0.,1.);float z=sqrt(max(1.-rr*rr,0.));
  vec3 nrm=vec3(q/R,z);float lit=clamp(dot(normalize(nrm),normalize(vec3(-.45,-.55,.7))),0.,1.);
  float sw=ang+rc*14.-T*.18;
  float fil=pow(abs(sin(sw*12.)),10.)*smoothstep(.015,.09,rc)*(1.-smoothstep(.11,.135,rc));
  float fil2=pow(abs(sin((ang-rc*22.+T*.1)*9.)),22.)*smoothstep(.02,.06,rc)*(1.-smoothstep(.08,.12,rc));
  vec2 pc=vec2(ang*7.6+T*.05,rc*95.-T*.3);float cells=smoothstep(.55,.85,sin(pc.x*3.)*sin(pc.y))*smoothstep(.05,.09,rc)*(1.-smoothstep(.12,.14,rc));
  float rim=exp(-pow((rc-R)/.0045,2.));float rim2=exp(-pow((rc-.098)/.003,2.))*(.55+.45*sin(ang*5.+T*.35));
  float rim3=exp(-pow((rc-.162)/.003,2.))*smoothstep(.2,1.,sin(ang*3.-T*.25)*.5+.5);
  float pulse=.5+.5*sin(T*.9);
  vec3 det=mix(vec3(1.,.96,.89),vec3(.97,.72,.58),smoothstep(.0,.11,rc));
  det=mix(det,vec3(.84,.55,.62),smoothstep(.085,.14,rc)*.6);
  det*=mix(.86,1.06,lit);
  det=mix(det,vec3(.84,.43,.36),fil*.5);
  det=mix(det,vec3(1.,.97,.92),fil2*.65);
  det=mix(det,vec3(.62,.40,.50),cells*.3);
  det=mix(det,vec3(.74,.42,.40),rim*.65);
  det=mix(det,vec3(1.,.95,.88),rim2*.7);
  det=mix(det,vec3(1.,.99,.95),exp(-rc*rc/(.0007+.0004*pulse))*.85);
  det=mix(det,vec3(1.,1.,.98),pow(lit,14.)*smoothstep(R,R*.6,rc)*.5);
  det*=mix(.9,1.03,lum);
  c=mix(c,vec3(.80,.50,.42),rim3*.55);a=max(a,rim3*.55);
  c=mix(c,det,cr*.88);a=max(a,cr*.95);
  float l=dot(c,vec3(.299,.587,.114));c=clamp(mix(vec3(l),c,vib),0.,1.);
  gl_FragColor=vec4(c*a,a);}`

/** The reference's own defaults. */
export const HARNESS_GRADE = { ink: 1.25, vibrance: 1.15, haze: 1 / 1.1, speed: 0.6 } as const

/** Builds the program and returns a paint(video, bgRgb, tSeconds) closure. */
export function createHarnessGL(canvas: HTMLCanvasElement, square: boolean) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true })
  if (!gl) return null

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null
    return s
  }
  const vs = compile(gl.VERTEX_SHADER, HARNESS_VERT)
  const fs = compile(gl.FRAGMENT_SHADER, HARNESS_FRAG)
  if (!vs || !fs) return null

  const prog = gl.createProgram()!
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'a')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

  const U = (n: string) => gl.getUniformLocation(prog, n)
  const uBg = U('bg'), uInk = U('ink'), uVib = U('vib'), uHaze = U('haze'), uT = U('T')
  const uAsp = U('asp'), uRs = U('rs'), uTex = U('tex')

  // wide: read the whole frame, correct for its 800/450 aspect.
  // square: read the centre 450 of 800 (offset 175/800), aspect 1, and shrink
  // rc by 450/800 so every radius threshold in the shader still lines up.
  gl.uniform2f(uTex, square ? 175 / 800 : 0, square ? 450 / 800 : 1)
  gl.uniform1f(uAsp, square ? 1 : 800 / 450)
  gl.uniform1f(uRs, square ? 450 / 800 : 1)
  gl.uniform1f(uInk, HARNESS_GRADE.ink)
  gl.uniform1f(uVib, HARNESS_GRADE.vibrance)
  gl.uniform1f(uHaze, HARNESS_GRADE.haze)

  let lastBg = ''
  return (video: HTMLVideoElement, bg: [number, number, number], bgKey: string, t: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height)
    if (bgKey !== lastBg) {
      lastBg = bgKey
      gl.uniform3f(uBg, bg[0] / 255, bg[1] / 255, bg[2] / 255)
    }
    gl.uniform1f(uT, t)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
}
