export function AmbientBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Fine circuit grid — full page base */}
      <div className="bg-grid-fine absolute inset-0" />
      {/* Scan line */}
      <div className="scanline" />
      {/* Electric orb — top left */}
      <div
        className="orb"
        style={{
          width: "46rem",
          height: "46rem",
          top: "-14rem",
          left: "-10rem",
          background:
            "radial-gradient(circle at 30% 30%, oklch(0.8 0.133 182.9 / 0.16), transparent 70%)",
          animation: "drift1 26s ease-in-out infinite",
        }}
      />
      {/* Navy orb — mid right */}
      <div
        className="orb"
        style={{
          width: "42rem",
          height: "42rem",
          top: "30%",
          right: "-14rem",
          background:
            "radial-gradient(circle at 60% 40%, oklch(0.371 0.057 253.2 / 0.32), transparent 70%)",
          animation: "drift2 32s ease-in-out infinite",
        }}
      />
      {/* Heritage teal orb — lower center */}
      <div
        className="orb"
        style={{
          width: "38rem",
          height: "38rem",
          bottom: "-12rem",
          left: "32%",
          background:
            "radial-gradient(circle at 50% 50%, oklch(0.531 0.061 197 / 0.18), transparent 72%)",
          animation: "drift1 30s ease-in-out infinite reverse",
        }}
      />
      <div
        className="grain"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          opacity: 0.04,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
