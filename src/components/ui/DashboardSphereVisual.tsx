import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { RotateCcw, Upload } from 'lucide-react';

const DEFAULT_UPLOADED_PATH = '/src/assets/images/voiceflow-sphere.png';
const SESSION_STORAGE_KEY = 'voiceflow_uploaded_sphere_data_url';

interface DashboardSphereVisualProps {
  active?: boolean;
  caption?: string;
}

export function DashboardSphereVisual({
  active = false,
  caption = 'Signature visual · Blue-green spherical wave',
}: DashboardSphereVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [imageSrc, setImageSrc] = useState<string | null>(() => {
    try {
      return localStorage.getItem(SESSION_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [attemptedDefault, setAttemptedDefault] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [canHoverPointer, setCanHoverPointer] = useState(false);

  // Detect fine pointer so mobile stays lightweight with pure CSS float
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHoverPointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Probe optional static bundled asset once if user hasn't picked a local file yet
  useEffect(() => {
    if (imageSrc || attemptedDefault) return;
    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (!cancelled) setImageSrc(DEFAULT_UPLOADED_PATH);
    };
    probe.onerror = () => {
      if (!cancelled) setAttemptedDefault(true);
    };
    probe.src = DEFAULT_UPLOADED_PATH;
    return () => {
      cancelled = true;
    };
  }, [imageSrc, attemptedDefault]);

  // Smooth spring-damped pointer parallax (GPU transform only, zero React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const springConfig = { stiffness: 90, damping: 24, mass: 0.9 };
  const parallaxX = useSpring(rawX, springConfig);
  const parallaxY = useSpring(rawY, springConfig);
  const tiltX = useSpring(rawRotateX, springConfig);
  const tiltY = useSpring(rawRotateY, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canHoverPointer || prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 18);
    rawY.set(ny * 14);
    rawRotateY.set(nx * 7);
    rawRotateX.set(-ny * 6);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const readFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;
      setImageSrc(result);
      // Persist locally if reasonably sized so refreshes keep the uploaded asset
      try {
        if (result.length < 3_500_000) {
          localStorage.setItem(SESSION_STORAGE_KEY, result);
        }
      } catch {
        // Ignore storage quota errors
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    readFile(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    readFile(e.dataTransfer.files?.[0]);
  };

  const handleClear = () => {
    setImageSrc(null);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative flex flex-col items-center justify-between overflow-hidden border bg-[#030506] vf-panel-subtle transition-colors duration-300 ${
        isDragging ? 'border-[#00E3AA]' : 'border-[#25252B]'
      }`}
      style={{ perspective: 900 }}
    >
      {/* Top quiet header row */}
      <div className="relative z-10 w-full px-5 py-3.5 border-b border-[#1E2226] flex items-center justify-between gap-3">
        <span className="font-mono-vf text-[11px] text-[#A7A7A9] truncate">
          {caption}
        </span>
        {imageSrc && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="text-[11px] font-mono-vf text-[#A7A7A9] hover:text-[#00E3AA] transition-colors cursor-pointer"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={handleClear}
              aria-label="Remove uploaded visual"
              className="text-[#A7A7A9] hover:text-[#FEFDF5] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>

      {/* Centered breathing stage with ambient blue-green & mint radial light */}
      <div className="relative w-full min-h-[290px] sm:min-h-[340px] flex items-center justify-center p-6 sm:p-10">
        {/* Soft atmospheric glow behind the visual */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full blur-[54px] transition-opacity duration-700 ${
            prefersReducedMotion ? 'opacity-25' : 'animate-sphere-glow'
          }`}
          style={{
            background: active
              ? 'radial-gradient(circle, rgba(0,227,170,0.42) 0%, rgba(45,172,196,0.24) 45%, rgba(0,0,0,0) 74%)'
              : 'radial-gradient(circle, rgba(0,227,170,0.28) 0%, rgba(45,172,196,0.18) 48%, rgba(0,0,0,0) 74%)',
          }}
        />

        {/* Delicate concentric hairline ring for architectural depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] rounded-full border border-[#1E2E30]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[356px] sm:h-[356px] rounded-full border border-[#142022]/60"
        />

        {imageSrc ? (
          <motion.div
            style={
              canHoverPointer && !prefersReducedMotion
                ? {
                    x: parallaxX,
                    y: parallaxY,
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformStyle: 'preserve-3d',
                  }
                : undefined
            }
            className="relative z-10 flex items-center justify-center w-full max-w-[320px] aspect-square"
          >
            {/* Outer slow floating & subtle breathing wrapper */}
            <div
              className={`w-full h-full flex items-center justify-center ${
                prefersReducedMotion ? '' : 'animate-sphere-float'
              }`}
            >
              {/* Inner ultra-slow continuous rotation (28s) */}
              <div
                className={`w-full h-full flex items-center justify-center ${
                  prefersReducedMotion ? '' : 'animate-sphere-rotate'
                }`}
              >
                <img
                  src={imageSrc}
                  alt="Blue-green dotted three-dimensional spherical wave structure"
                  className="w-full h-full object-contain mix-blend-screen select-none pointer-events-none"
                  draggable={false}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          /* Respectful upload-ready frame when exact user image isn't attached yet */
          <div className="relative z-10 max-w-[290px] text-center flex flex-col items-center gap-4 py-4">
            <div
              className={`w-16 h-16 rounded-full border border-[#2C3E40] bg-[#070B0C] flex items-center justify-center ${
                prefersReducedMotion ? '' : 'animate-sphere-float'
              }`}
            >
              <Upload className="w-5 h-5 text-[#00E3AA]" />
            </div>
            <div>
              <p className="text-[14px] font-medium text-[#FEFDF5]">
                Attach your uploaded sphere visual
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#A7A7A9]">
                Your exact image file was not included in this workspace. Drop it here or select it to preview the floating, rotating animation immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-1 inline-flex items-center gap-2 px-4 py-2 text-[12px] font-semibold bg-[#00E3AA] text-[#000000] rounded-[3px] hover:bg-[#FEFDF5] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Select image file</span>
            </button>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          aria-label="Upload spherical wave visual"
          className="sr-only"
        />
      </div>

      {/* Subtle bottom vignette + motion note */}
      <div className="relative z-10 w-full px-5 py-3 border-t border-[#1E2226] bg-[#060809]/80 flex items-center justify-between gap-3 text-[11px] font-mono-vf text-[#7D8285]">
        <span>{imageSrc ? 'Blend: screen · Aspect preserved' : 'Ready for PNG / JPG / WebP'}</span>
        <span>{canHoverPointer && !prefersReducedMotion ? 'Gentle cursor parallax' : 'Ambient float'}</span>
      </div>
    </div>
  );
}
