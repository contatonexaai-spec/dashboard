import { useEffect, useRef, useState } from "react";

// Animated counter hook
export const useAnimatedCounter = (end: number, duration = 1500, decimals = 0) => {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    startTime.current = null;
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Number((eased * end).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, decimals]);

  return value;
};

// Particles background component
export const Particles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 15,
    color: ['rgba(147,51,234,0.4)', 'rgba(124,58,237,0.3)', 'rgba(168,85,247,0.3)', 'rgba(107,33,168,0.35)'][Math.floor(Math.random() * 4)],
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// Aurora background
export const AuroraBackground = () => (
  <div className="aurora">
    <div className="aurora-orb" />
    <div className="aurora-orb" />
    <div className="aurora-orb" />
    <div className="aurora-orb" />
  </div>
);

// Animated KPI value
export const AnimatedValue = ({
  value,
  prefix = "",
  suffix = "",
  className = "",
  style = {},
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const animated = useAnimatedCounter(value, 1800, value % 1 !== 0 ? 1 : 0);
  return (
    <span className={className} style={style}>
      {prefix}{animated}{suffix}
    </span>
  );
};

// Neon accent line component
export const NeonAccentLine = ({ color = "purple" }: { color?: string }) => {
  const colors: Record<string, string> = {
    purple: "linear-gradient(90deg, transparent, #6B21A8, #9333EA, #A855F7, transparent)",
    green: "linear-gradient(90deg, transparent, #22c55e, #16a34a, transparent)",
    mixed: "linear-gradient(90deg, transparent, #7C3AED, #A855F7, #C084FC, transparent)",
  };

  return (
    <div
      className="absolute top-0 left-6 right-6 h-px"
      style={{
        background: colors[color] || colors.purple,
        opacity: 0.6,
        boxShadow: `0 0 8px ${color === 'green' ? 'rgba(34,197,94,0.3)' : 'rgba(147,51,234,0.3)'}`,
      }}
    />
  );
};

// Ring progress
export const RingProgress = ({
  value,
  size = 48,
  strokeWidth = 4,
  color = "#A855F7",
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  const pad = strokeWidth + 4;
  const svgSize = size + pad * 2;
  const center = svgSize / 2;

  return (
    <svg width={svgSize} height={svgSize} className="ring-progress" style={{ margin: -pad }}>
      <circle
        cx={center} cy={center} r={radius}
        stroke="rgba(255,255,255,0.04)"
        strokeWidth={strokeWidth}
        fill="none"
      />
      <circle
        cx={center} cy={center} r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: "stroke-dashoffset 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          filter: `drop-shadow(0 0 4px ${color})`,
        }}
      />
    </svg>
  );
};
