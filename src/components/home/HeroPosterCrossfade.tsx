import heroSectionVideo from "../../assets/landscape/hero-section.mp4";

export function HeroPosterCrossfade() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        src={heroSectionVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-void/70 md:hidden" />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/60 md:hidden" />
    </div>
  );
}
