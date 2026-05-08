export function VisualBreak() {
  return (
    <section className="relative h-[70vh] overflow-hidden">
      <video
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/ab-homepage/hero-video-poster.png"
      >
        <source src="/ab-homepage/copal-hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/20 via-transparent to-navy/60" />
    </section>
  );
}
