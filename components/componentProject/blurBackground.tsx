export default function BlurBackground() {
  return (
    <>
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: `
        radial-gradient(circle, var(--foreground) 0.6px, transparent 1.2px),
        linear-gradient(180deg, transparent, var(--background))
      `,
          backgroundRepeat: "repeat",
          backgroundSize: "12px 12px, 100% 100%",
        }}
      />

      <div
        className="absolute rounded-full bg-[var(--primary)] opacity-20 blur-3xl pulse-blur"
        style={{
          width: "200px",
          height: "200px",
          top: "20%",
          left: "10%",
          animationDuration: "4000ms",
          animationTimingFunction: "ease-in-out",
          animationIterationCount: "infinite",
        }}
      />
      <div
        className="absolute rounded-full bg-[var(--primary)] opacity-15 blur-2xl pulse-blur"
        style={{
          width: "150px",
          height: "150px",
          top: "50%",
          left: "70%",
          animationDuration: "6000ms",
          animationTimingFunction: "ease-in-out",
          animationIterationCount: "infinite",
          animationDelay: "2000ms",
        }}
      />
    </>
  );
}
