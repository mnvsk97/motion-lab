import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const bgFrag = /* glsl */ `
uniform float uTime; uniform vec2 uMouse; uniform vec2 uRes; uniform float uScroll;
varying vec2 vUv;
${NOISE}
float fbm(vec3 p){float a=0.5;float s=0.0;for(int i=0;i<5;i++){s+=a*snoise(p);p*=2.02;a*=0.5;}return s;}
void main(){
  vec2 uv=vUv; vec2 p=(uv-0.5)*vec2(uRes.x/uRes.y,1.0);
  vec2 m=(uMouse)*vec2(uRes.x/uRes.y,1.0)*0.5;
  float d=length(p-m);
  float t=uTime*0.06;
  vec3 q=vec3(p*1.4,t);
  float w1=fbm(q+vec3(0.0,0.0,0.0));
  float w2=fbm(q+vec3(w1*1.6+m.x,w1*1.2+m.y,t*1.5));
  float f=fbm(q+vec3(w2*2.0,w2*1.8,uScroll*0.8));
  f+=0.25*exp(-d*3.5);
  vec3 ink=vec3(0.031,0.031,0.04);
  vec3 violet=vec3(0.36,0.22,0.95);
  vec3 ember=vec3(1.0,0.31,0.17);
  vec3 acid=vec3(0.78,1.0,0.24);
  vec3 col=ink;
  col=mix(col,violet*0.42,smoothstep(-0.05,0.6,f));
  col=mix(col,ember*0.7,smoothstep(0.35,0.85,w2*0.9+f*0.3));
  col=mix(col,acid,smoothstep(0.62,0.95,f+0.1*sin(uTime*0.3)));
  // contour lines
  float lines=abs(fract(f*9.0)-0.5);
  col+=vec3(0.95,0.93,0.88)*smoothstep(0.03,0.0,lines)*0.06;
  // vignette + darken for text legibility
  float vig=smoothstep(1.25,0.25,length(p*vec2(0.9,1.1)));
  col*=mix(0.25,1.0,vig);
  col*=1.0-uScroll*0.6;
  gl_FragColor=vec4(col,1.0);
}`

function Background() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { size, viewport, camera } = useThree()
  const vp = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, -2))
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2() }, uRes: { value: new THREE.Vector2(1, 1) }, uScroll: { value: 0 } }),
    [],
  )
  useFrame((state, dt) => {
    const u = uniforms
    u.uTime.value += Math.min(dt, 0.05)
    u.uMouse.value.lerp(state.pointer, 0.04)
    u.uRes.value.set(size.width, size.height)
    u.uScroll.value = THREE.MathUtils.lerp(u.uScroll.value, Math.min(window.scrollY / window.innerHeight, 1), 0.1)
  })
  return (
    <mesh scale={[vp.width * 1.05, vp.height * 1.05, 1]} position={[0, 0, -2]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
        fragmentShader={bgFrag}
        depthWrite={false}
      />
    </mesh>
  )
}

const blobVert = /* glsl */ `
uniform float uTime; uniform float uAmp; uniform float uFreq;
varying vec3 vNormal; varying vec3 vView; varying float vDisp;
${NOISE}
void main(){
  vec3 p=position;
  float n=snoise(p*uFreq+vec3(uTime*0.35));
  float n2=snoise(p*uFreq*2.3-vec3(uTime*0.2));
  float disp=(n*0.75+n2*0.25)*uAmp;
  p+=normal*disp;
  vDisp=disp;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  vView=normalize(-mv.xyz);
  // approximate displaced normal
  vNormal=normalize(normalMatrix*(normal+vec3(n,n2,n*n2)*uAmp*0.9));
  gl_Position=projectionMatrix*mv;
}`
const blobFrag = /* glsl */ `
uniform float uTime;
varying vec3 vNormal; varying vec3 vView; varying float vDisp;
vec3 pal(float t){
  vec3 a=vec3(0.78,1.0,0.24); vec3 b=vec3(0.55,0.42,1.0); vec3 c=vec3(1.0,0.31,0.17);
  float x=fract(t);
  return x<0.333? mix(a,b,x*3.0) : x<0.666? mix(b,c,(x-0.333)*3.0) : mix(c,a,(x-0.666)*3.0);
}
void main(){
  float fres=pow(1.0-max(dot(normalize(vNormal),normalize(vView)),0.0),2.2);
  vec3 irid=pal(fres*0.9+vDisp*1.6+uTime*0.05);
  vec3 base=vec3(0.03,0.03,0.045);
  vec3 col=mix(base,irid*0.9,smoothstep(0.05,1.0,fres));
  col+=irid*0.08;
  float bands=smoothstep(0.06,0.0,abs(fract(vDisp*9.0+uTime*0.08)-0.5));
  col+=irid*bands*(0.18+fres*0.4);
  float spec=pow(max(dot(reflect(-normalize(vView),normalize(vNormal)),normalize(vec3(0.4,0.8,0.6))),0.0),24.0);
  col+=spec*0.35;
  gl_FragColor=vec4(col,1.0);
}`

function Blob({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uAmp: { value: 0.28 }, uFreq: { value: 1.1 } }), [])
  const target = useRef(new THREE.Vector2())
  useFrame((state, dt) => {
    const m = mesh.current
    if (!m) return
    const d = Math.min(dt, 0.05)
    uniforms.uTime.value += d * (reduced ? 0.2 : 1)
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.5)
    target.current.lerp(state.pointer, 0.05)
    const speed = state.pointer.length()
    uniforms.uAmp.value = THREE.MathUtils.lerp(uniforms.uAmp.value, 0.24 + speed * 0.12 + scroll * 0.35, 0.05)
    m.rotation.y += d * 0.15
    m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, -target.current.y * 0.6, 0.06)
    m.rotation.z = THREE.MathUtils.lerp(m.rotation.z, target.current.x * 0.4, 0.06)
    const mobile = viewport.aspect < 0.9
    m.position.x = THREE.MathUtils.lerp(m.position.x, (mobile ? viewport.width * 0.18 : viewport.width * 0.24) + target.current.x * 0.35, 0.06)
    m.position.y = THREE.MathUtils.lerp(m.position.y, (mobile ? viewport.height * 0.22 : viewport.height * 0.04) + target.current.y * 0.25 + scroll * 1.6, 0.08)
    const s = (mobile ? 0.62 : 0.82) * (1 - scroll * 0.25)
    m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, s, 0.08))
  })
  return (
    <mesh ref={mesh} scale={0.001}>
      <icosahedronGeometry args={[1.2, 48]} />
      <shaderMaterial uniforms={uniforms} vertexShader={blobVert} fragmentShader={blobFrag} />
    </mesh>
  )
}

export default function HeroScene({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      eventSource={document.body}
      eventPrefix="client"
    >
      <color attach="background" args={['#08080a']} />
      <Background />
      <Blob reduced={reduced} />
    </Canvas>
  )
}
