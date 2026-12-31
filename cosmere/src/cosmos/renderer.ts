// Desenha os planetas em WebGL. Um único contexto, fora da tela, atende todos
// os planetas da página; cada um recebe a imagem pronta em um canvas 2D comum.
export const planetKinds = ['scadrial', 'roshar', 'nalthis', 'lumar', 'komashi', 'canticle', 'sel'] as const;
export type PlanetKind = (typeof planetKinds)[number];
export type Light = [number, number, number];

/** O canvas é maior que o planeta para caber o brilho da atmosfera. */
export const HALO = 1.25;

const VERT = 'attribute vec2 a;varying vec2 p;void main(){p=a*1.25;gl_Position=vec4(a,0.,1.);}';
const FRAG = `
precision highp float;
varying vec2 p;
uniform float kind, rot, aa;
uniform vec3 light;
float hash(vec3 q){q=fract(q*.1031);q+=dot(q,q.zyx+31.32);return fract((q.x+q.y)*q.z);}
float noise(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*noise(q);q=q*2.03+7.1;a*=.5;}return s;}
float ridge(vec3 q){return 1.-abs(2.*fbm(q)-1.)*1.9;}
void main(){
 float r=length(p);
 vec3 air = kind<.5?vec3(1.,.28,.16):kind<1.5?vec3(.95,.72,.5):kind<2.5?vec3(1.,.38,.62):kind<3.5?vec3(.25,.9,.55):kind<4.5?vec3(.2,.75,1.):kind<5.5?vec3(1.,.22,.1):vec3(.5,.95,.75);
 vec3 L=normalize(light);
 vec2 dir=p/max(r,.001);
 float side=clamp(dot(dir,L.xy)*.75+.45+L.z*.3,0.,1.);
 float g=exp(-(max(r,1.)-1.)*13.)*(1.-smoothstep(1.02,1.24,r))*side*.75;
 vec4 halo=vec4(air*g,g*.6);
 if(r>=1.+aa){gl_FragColor=halo;return;}
 vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
 float ct=.94,st=.34;
 vec3 t=vec3(ct*n.x+st*n.y,-st*n.x+ct*n.y,n.z);
 float c=cos(rot),s=sin(rot);
 vec3 q=vec3(c*t.x-s*t.z,t.y,s*t.x+c*t.z)+vec3(11.,5.,17.);
 vec3 u=q-vec3(11.,5.,17.);
 vec3 col, glow=vec3(0.);
 if(kind<.5){ // Scadrial: vermelho-ferrugem, cinza e névoa
  float h=fbm(q*2.6), m=fbm(vec3(q.x*2.,q.y*6.,q.z*2.)+h*2.4);
  col=mix(vec3(.1,.03,.025),vec3(.5,.11,.07),smoothstep(.3,.56,h));
  col=mix(col,vec3(.8,.27,.17),smoothstep(.54,.74,h));
  col=mix(col,vec3(.72,.55,.5),smoothstep(.52,.8,m)*.6);
 }else if(kind<1.5){ // Roshar: marrom rochoso, mares estreitos e a grande tempestade
  float h=fbm(q*1.7+3.), e=fbm(q*6.+fbm(q*4.)*2.);
  col=mix(vec3(.2,.12,.07),vec3(.62,.44,.28),smoothstep(.28,.7,e));
  col=mix(col,vec3(.8,.66,.47),smoothstep(.58,.8,fbm(q*3.4+6.))*.6);
  col*=.75+.5*smoothstep(.4,.6,ridge(q*3.));
  col=mix(vec3(.05,.13,.17),col,smoothstep(.36,.41,h));
  float w=fbm(q*2.+fbm(q*3.4)*2.6);
  col=mix(col,vec3(.96,.94,.9),smoothstep(.57,.76,w)*.85);
 }else if(kind<2.5){ // Nalthis: faixas de rosa e laranja
  float w=u.y*2.3+fbm(q*2.2+fbm(q*2.)*1.8)*2.6;
  float k=fract(w*.5)*4.;
  vec3 c0=vec3(.62,.08,.34),c1=vec3(.95,.26,.52),c2=vec3(1.,.5,.2),c3=vec3(1.,.62,.62);
  col=k<1.?mix(c0,c1,smoothstep(0.,1.,k)):k<2.?mix(c1,c2,smoothstep(1.,2.,k)):k<3.?mix(c2,c3,smoothstep(2.,3.,k)):mix(c3,c0,smoothstep(3.,4.,k));
  col*=.5+.95*fbm(vec3(q.x*4.,q.y*10.,q.z*4.)+fbm(q*4.)*2.);
 }else if(kind<3.5){ // Lumar: mares de esporos, cada um de uma cor
  vec3 w=normalize(u+vec3(fbm(q*2.6)-.47,fbm(q*2.6+5.)-.47,fbm(q*2.6+9.)-.47)*.95);
  float b1=-2.,b2=-2.,id=0.;
  for(int i=0;i<12;i++){float k=float(i);float y=1.-(k+.5)/6.;float a=k*2.39996;float e=sqrt(1.-y*y);
   float d=dot(w,vec3(cos(a)*e,y,sin(a)*e));if(d>b1){b2=b1;b1=d;id=k;}else if(d>b2)b2=d;}
  float m=mod(id,6.);
  col=m<.5?vec3(.05,.5,.27):m<1.5?vec3(.1,.62,.36):m<2.5?vec3(.62,.09,.12):m<3.5?vec3(.08,.27,.62):m<4.5?vec3(.86,.66,.14):vec3(.74,.36,.5);
  col*=.45+1.05*fbm(vec3(q.x*5.,q.y*9.,q.z*5.)+fbm(q*6.)*2.);
  col*=mix(.4,1.,smoothstep(0.,.14,b1-b2));
 }else if(kind<4.5){ // Komashi: noite cortada por linhas de luz
  col=mix(vec3(.015,.05,.1),vec3(.04,.2,.3),fbm(q*3.));
  float a=smoothstep(.93,1.,ridge(q*1.7)),b=smoothstep(.94,1.,ridge(q*1.9+9.));
  glow=vec3(.1,.85,1.)*a+vec3(1.,.16,.62)*b;
  glow+=vec3(.05,.3,.4)*smoothstep(.72,1.,ridge(q*1.7))+vec3(.35,.03,.2)*smoothstep(.75,1.,ridge(q*1.9+9.));
 }else if(kind<5.5){ // Cântico: crosta queimada pelo sol
  float h=fbm(q*3.);
  col=mix(vec3(.07,.02,.02),vec3(.42,.07,.05),h);
  float e=ridge(q*2.3+h);
  glow=vec3(1.,.3,.05)*smoothstep(.8,1.,e)+vec3(1.,.75,.3)*smoothstep(.95,1.,e);
 }else{ // Sel: terras verdes e mares azul-claros
  float h=fbm(q*2.1+1.5);
  col=mix(vec3(.1,.4,.52),vec3(.32,.7,.78),smoothstep(.3,.5,h));
  col=mix(col,mix(vec3(.16,.36,.12),vec3(.52,.72,.32),fbm(q*6.)),smoothstep(.47,.5,h));
  col=mix(col,vec3(1.,1.,.97),smoothstep(.56,.75,fbm(vec3(q.x*2.,q.y*5.,q.z*2.)+4.))*.7);
 }
 float d=dot(n,L);
 float lit=smoothstep(-.12,.9,d);
 float rim=pow(1.-n.z,3.);
 vec3 o=col*(lit*1.35+.035)+glow*(.35+.65*lit)+air*rim*(lit*.95+.05);
 float cover=1.-smoothstep(1.-aa,1.+aa,r);
 gl_FragColor=mix(halo,vec4(min(o,1.),1.),cover);
}`;

interface Engine { gl: WebGLRenderingContext; canvas: HTMLCanvasElement; u: Record<string, WebGLUniformLocation | null> }
let engine: Engine | null | undefined;

function start(): Engine | null {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512; // o padrão do navegador é 300×150 e cortaria os planetas
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['kind', 'rot', 'aa', 'light'].map((n) => [n, gl.getUniformLocation(program, n)]));
  // Se o aparelho descartar o contexto, o próximo quadro cria outro.
  canvas.addEventListener('webglcontextlost', () => { engine = undefined; });
  return { gl, canvas, u };
}

/** Desenha um planeta no canvas. Devolve false quando não há WebGL. */
export function drawPlanet(target: HTMLCanvasElement, kind: PlanetKind, size: number, rot: number, light: Light): boolean {
  if (engine === undefined) engine = start();
  if (!engine) return false;
  const { gl, canvas, u } = engine;
  const s = Math.max(16, Math.round(size));
  if (canvas.width < s) { canvas.width = s; canvas.height = s; }
  gl.viewport(0, canvas.height - s, s, s);
  gl.uniform1f(u.kind, planetKinds.indexOf(kind));
  gl.uniform1f(u.rot, rot);
  gl.uniform1f(u.aa, 2.5 / s);
  gl.uniform3f(u.light, ...light);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (target.width !== s) { target.width = s; target.height = s; }
  const ctx = target.getContext('2d');
  if (!ctx) return false;
  ctx.clearRect(0, 0, s, s);
  ctx.drawImage(canvas, 0, 0, s, s, 0, 0, s, s);
  return true;
}

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
