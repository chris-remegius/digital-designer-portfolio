export default function AuroraBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Deep purple blob — top left */}
      <div
        className="aurora-blob-1 absolute -top-1/4 -left-1/4 w-[70vw] h-[70vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.45 0.26 290 / 0.9) 0%, transparent 70%)",
        }}
      />
      {/* Cyan blob — top right */}
      <div
        className="aurora-blob-2 absolute -top-1/4 -right-1/4 w-[60vw] h-[60vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.22 200 / 0.8) 0%, transparent 70%)",
        }}
      />
      {/* Indigo blob — bottom center */}
      <div
        className="aurora-blob-3 absolute -bottom-1/4 left-1/4 w-[55vw] h-[55vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.42 0.24 270 / 0.85) 0%, transparent 70%)",
        }}
      />
      {/* Cyan-teal accent — bottom right */}
      <div
        className="aurora-blob-4 absolute bottom-0 -right-1/6 w-[40vw] h-[40vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.68 0.18 185 / 0.7) 0%, transparent 70%)",
        }}
      />
      {/* Overall noise/grain overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
