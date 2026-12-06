const BLOBS = [
  {
    color: "var(--blob-1)",
    style: { top: "-22vmax", left: "-12vmax" },
    duration: "22s",
  },
  {
    color: "var(--blob-2)",
    style: { top: "8vmax", right: "-22vmax" },
    duration: "28s",
  },
  {
    color: "var(--blob-3)",
    style: { bottom: "-28vmax", left: "18vmax" },
    duration: "34s",
  },
];

const AuroraBackground = () => {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {BLOBS.map((b, i) => (
        <span
          key={i}
          className="absolute h-[55vmax] w-[55vmax] rounded-full blur-[90px]"
          style={{
            ...b.style,
            background: b.color,
            opacity: "var(--blob-opacity)",
            animation: `aurora-float ${b.duration} ease-in-out infinite alternate`,
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at 50% 0%, #000 15%, transparent 65%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 0%, #000 15%, transparent 65%)",
        }}
      />
    </div>
  );
};

export default AuroraBackground;
