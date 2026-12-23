import React, { useEffect, useRef } from "react";

interface ReadoutProps {
  mode?: "wave" | "arch" | "inverted";
  className?: string;
  vfxEnabled?: boolean;
}

export const Readout: React.FC<ReadoutProps> = ({
  mode = "wave",
  className = "",
  vfxEnabled = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2");
    if (!gl) return;

    const vs = `#version 300 es
      in vec2 a_pos;
      out vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }`;

    const fs = `#version 300 es
      precision highp float;
      in vec2 v_uv;
      uniform float u_time;
      uniform int u_mode;
      out vec4 fragColor;
      void main() {
        vec2 grid = vec2(44.0, 16.0);
        vec2 cell = floor(v_uv * grid);
        vec2 local = fract(v_uv * grid);
        float nx = cell.x / grid.x;
        float ny = cell.y / grid.y;
        float curve = 0.5 + 0.24 * sin(nx * 6.2831 + u_time * 1.15);
        if (u_mode == 1) curve = 0.25 + 0.55 * sin(nx * 3.14159);
        if (u_mode == 2) curve = 0.78 - 0.52 * sin(nx * 3.14159);
        float band = exp(-pow((ny - curve) * 5.2, 2.0));
        float glyph = step(0.18, local.x) * step(local.x, 0.82) * step(0.16, local.y) * step(local.y, 0.84);
        float pulse = 0.55 + 0.45 * sin(u_time * 2.2 + cell.x * 0.35);
        vec3 base = vec3(0.03, 0.05, 0.11);
        vec3 cobalt = vec3(0.133, 0.282, 0.988);
        vec3 lime = vec3(0.808, 0.988, 0.220);
        vec3 col = mix(cobalt, lime, clamp(band * pulse, 0.0, 1.0));
        fragColor = vec4(mix(base, col, glyph * clamp(band * 1.15, 0.08, 1.0)), 1.0);
      }`;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMode = gl.getUniformLocation(prog, "u_mode");
    const modeVal = mode === "arch" ? 1 : mode === "inverted" ? 2 : 0;

    let raf = 0;
    const start = performance.now();
    const draw = (now: number) => {
      canvas.width = canvas.clientWidth || 600;
      canvas.height = canvas.clientHeight || 200;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform1i(uMode, modeVal);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (vfxEnabled) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [mode, vfxEnabled]);

  return <canvas ref={canvasRef} className={`w-full h-full block rounded-2xl ${className}`} />;
};
