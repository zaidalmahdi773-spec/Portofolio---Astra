/**
 * Deterministic gradient composition used when a project/achievement
 * has no uploaded cover image — keeps the grid beautiful with sample data.
 * Monochrome metallic-silver palettes (celestial observatory mood).
 */
const PALETTES = [
  ["#0a0c0f", "#2e343b", "#d8dce1"],
  ["#050607", "#414751", "#9299a3"],
  ["#0e1114", "#24282e", "#c7ccd2"],
  ["#0a0c0f", "#353b43", "#e3e7ea"],
  ["#111418", "#3a4048", "#b8bec7"],
  ["#07080a", "#2a2f36", "#aeb5bd"],
] as const;

export function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default function GradientCover({
  seed,
  label,
  className = "",
}: {
  seed: string;
  label?: string;
  className?: string;
}) {
  const [a, b, c] = PALETTES[hashString(seed) % PALETTES.length];
  const angle = hashString(seed + "a") % 360;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 120% at ${20 + (angle % 40)}% 15%, ${c}55, transparent 55%), linear-gradient(${angle}deg, ${a}, ${b} cc, ${a})`,
      }}
      aria-hidden={label ? undefined : "true"}
    >
      {/* fine grid texture */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      {label ? (
        <span className="absolute bottom-3 left-3 font-display text-sm tracking-wide text-white/70">
          {label}
        </span>
      ) : null}
    </div>
  );
}
