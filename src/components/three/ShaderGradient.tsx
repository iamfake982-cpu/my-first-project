'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;

  // Simplex noise (Ashima)
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
  float snoise(vec2 v){
    const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
    vec2 i=floor(v+dot(v,C.yy));
    vec2 x0=v-i+dot(i,C.xx);
    vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);
    vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1;
    i=mod289(i);
    vec3 p=permute(permute(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));
    vec3 m=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);
    m=m*m; m=m*m;
    vec3 x=2.0*fract(p*C.www)-1.0;
    vec3 h=abs(x)-0.5;
    vec3 ox=floor(x+0.5);
    vec3 a0=x-ox;
    m*=1.79284291400159-0.85373472095314*(a0*a0+h*h);
    vec3 g;
    g.x=a0.x*x0.x+h.x*x0.y;
    g.yz=a0.yz*x12.xz+h.yz*x12.yw;
    return 130.0*dot(m,g);
  }

  void main(){
    vec2 uv = vUv;
    vec2 p = uv - 0.5;
    p.x *= 1.6;

    float t = uTime * 0.08;
    float n1 = snoise(p * 1.6 + vec2(t, -t*0.6) + uMouse*0.3);
    float n2 = snoise(p * 3.2 - vec2(t*0.8, t) + uMouse*0.2);
    float n = n1 * 0.6 + n2 * 0.4;

    vec3 c1 = vec3(0.00, 0.90, 1.00); // cyan
    vec3 c2 = vec3(0.66, 0.33, 0.97); // violet
    vec3 c3 = vec3(0.93, 0.28, 0.60); // magenta
    vec3 c4 = vec3(0.01, 0.00, 0.08); // deep abyss

    vec3 col = mix(c4, c2, smoothstep(-0.6, 0.6, n));
    col = mix(col, c1, smoothstep(0.2, 0.9, n1));
    col = mix(col, c3, smoothstep(0.3, 0.95, n2) * 0.7);

    // radial falloff to keep background moody
    float r = length(p);
    col *= smoothstep(1.2, 0.2, r);
    col += 0.04;

    // grain
    float g = fract(sin(dot(uv, vec2(12.9898,78.233))) * 43758.5453);
    col += (g - 0.5) * 0.03;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function Plane() {
  const ref = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.uniforms.uTime.value = state.clock.elapsedTime;
    const m = state.mouse;
    ref.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(m.x, m.y),
      0.04
    );
  });
  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={ref}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function ShaderGradient() {
  return (
    <Canvas
      className="!fixed inset-0 !-z-10"
      gl={{ antialias: false, alpha: false }}
      camera={{ position: [0, 0, 1] }}
    >
      <Plane />
    </Canvas>
  );
}
