import { useEffect, useRef } from 'react';
import { Cpu, Globe, Layers, Sparkles } from 'lucide-react';

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isAccent: boolean;
}

/**
 * Lightweight Canvas neural network backdrop for the Hero section.
 * Scales particle count down on mobile and renders a crisp static frame
 * when prefers-reduced-motion is enabled.
 */
export function HeroParticleBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let nodes: ParticleNode[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const count = isMobile ? 16 : 36;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isMobile ? 0.16 : 0.28),
        vy: (Math.random() - 0.5) * (isMobile ? 0.16 : 0.28),
        radius: idx % 4 === 0 ? 2.1 : 1.3,
        isAccent: idx % 3 === 0,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const connectionDist = width < 768 ? 115 : 155;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isAccent || b.isAccent
                ? `rgba(255, 138, 0, ${alpha.toFixed(3)})`
                : `rgba(255, 255, 255, ${(alpha * 0.55).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.isAccent
          ? 'rgba(255, 138, 0, 0.78)'
          : 'rgba(255, 255, 255, 0.42)';
        ctx.fill();
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    setup();
    drawFrame();

    const onResize = () => {
      setup();
      if (prefersReduced) drawFrame();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
}

const coreNodes = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence',
    subtitle: 'Modern AI Workflows',
    accent: true,
    desktopPos: 'top-[6%] left-[2%]',
    delay: '0s',
  },
  {
    icon: Layers,
    title: 'Computer Literacy',
    subtitle: 'Structured Foundations',
    accent: false,
    desktopPos: 'top-[12%] right-[1%]',
    delay: '-2.2s',
  },
  {
    icon: Globe,
    title: 'Digital Marketing',
    subtitle: 'Strategy & Channels',
    accent: false,
    desktopPos: 'bottom-[8%] left-[3%]',
    delay: '-4.1s',
  },
  {
    icon: Sparkles,
    title: 'Digital Skills',
    subtitle: 'Practical Guidance',
    accent: true,
    desktopPos: 'bottom-[11%] right-[2%]',
    delay: '-1.3s',
  },
];

/**
 * Signature 3D-inspired AI Neural Core & Floating Holographic Learning Architecture.
 * Mobile (<640px): crisp compact orbital centerpiece paired with a clean 2x2 glass capability grid (zero overlap at 360px).
 * Tablet/Desktop (sm+): full spatial floating glass modules orbiting the isometric neural prism.
 */
export function HeroAiComposition() {
  return (
    <div aria-hidden="true" className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Orbital Neural Stage */}
      <div className="relative w-full max-w-[270px] sm:max-w-[540px] mx-auto aspect-square sm:aspect-[1/0.92] flex items-center justify-center">
        {/* Ambient Orange Radial Core Glow */}
        <div
          className="absolute w-[74%] h-[74%] rounded-full animate-jda-glow pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,138,0,0.28) 0%, rgba(255,138,0,0.08) 45%, transparent 72%)',
          }}
        />

        {/* Precision SVG Orbital Rings & Neural Lattice */}
        <svg viewBox="0 0 460 460" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="jdaOrangeArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#FF8A00" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="jdaGlassPlane" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
            </linearGradient>
            <radialGradient id="jdaCoreRadial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#FF8A00" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FF8A00" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer Orbital Ring */}
          <g className="animate-jda-orbit-cw" style={{ transformOrigin: '230px 230px' }}>
            <circle
              cx="230"
              cy="230"
              r="188"
              stroke="url(#jdaOrangeArc)"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
            <circle cx="230" cy="42" r="4.5" fill="#FF8A00" />
            <circle cx="418" cy="230" r="3" fill="#FFFFFF" fillOpacity="0.65" />
          </g>

          {/* Middle Inclined Ring */}
          <g className="animate-jda-orbit-ccw" style={{ transformOrigin: '230px 230px' }}>
            <ellipse
              cx="230"
              cy="230"
              rx="148"
              ry="110"
              stroke="rgba(255,255,255,0.13)"
              strokeWidth="1"
              transform="rotate(-24 230 230)"
            />
            <circle cx="96" cy="172" r="3.5" fill="#FF8A00" />
            <circle cx="364" cy="288" r="3" fill="#FF8A00" fillOpacity="0.7" />
          </g>

          {/* Neural Connection Vectors */}
          <g stroke="rgba(255,138,0,0.32)" strokeWidth="1">
            <line x1="230" y1="230" x2="108" y2="128" />
            <line x1="230" y1="230" x2="356" y2="132" />
            <line x1="230" y1="230" x2="114" y2="332" />
            <line x1="230" y1="230" x2="350" y2="328" />
            <line x1="108" y1="128" x2="356" y2="132" stroke="rgba(255,255,255,0.09)" />
            <line x1="114" y1="332" x2="350" y2="328" stroke="rgba(255,255,255,0.09)" />
          </g>

          {/* Isometric Layered 3D Glass Hexagonal Prism Stack */}
          <g transform="translate(230 230)">
            <polygon
              points="0,78 68,39 0,0 -68,39"
              fill="url(#jdaGlassPlane)"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
            <polygon
              points="0,48 68,9 0,-30 -68,9"
              fill="rgba(255,138,0,0.1)"
              stroke="rgba(255,138,0,0.5)"
              strokeWidth="1.2"
            />
            <polygon
              points="0,18 68,-21 0,-60 -68,-21"
              fill="url(#jdaGlassPlane)"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.2"
            />
            <circle cx="0" cy="-21" r="24" fill="url(#jdaCoreRadial)" />
            <circle cx="0" cy="-21" r="5" fill="#FFFFFF" />
          </g>
        </svg>

        {/* Desktop & Tablet Floating Spatial Glass Cards */}
        {coreNodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.title}
              style={{ animationDelay: node.delay }}
              className={`hidden sm:block animate-jda-float absolute ${node.desktopPos} rounded-xl bg-[#111318]/88 backdrop-blur-md border ${
                node.accent ? 'border-[#FF8A00]/32' : 'border-white/12'
              } px-3.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] max-w-[205px]`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                    node.accent
                      ? 'bg-[#FF8A00]/15 border-[#FF8A00]/35'
                      : 'bg-white/[0.06] border-white/15'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#FF8A00]" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{node.title}</p>
                  <p className="text-[11px] text-[#A1A1AA] truncate">{node.subtitle}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dedicated Mobile-First 2x2 Glass Capability Grid (Clean & Zero Overlap at 360px+) */}
      <div className="sm:hidden grid grid-cols-2 gap-2.5 mt-2">
        {coreNodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.title}
              className={`rounded-xl bg-[#111318]/90 border ${
                node.accent ? 'border-[#FF8A00]/30' : 'border-white/10'
              } p-3`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-7 h-7 rounded-lg bg-[#FF8A00]/12 border border-[#FF8A00]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-[#FF8A00]" />
                </span>
                <p className="text-xs font-semibold text-white leading-tight">{node.title}</p>
              </div>
              <p className="text-[11px] text-[#A1A1AA] leading-snug">{node.subtitle}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
