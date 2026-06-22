export function GrainOverlay() {
  return (
    <div className="grain-overlay" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg">
        <filter id="grain-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
            result="noise"
          >
            <animate
              attributeName="seed"
              from="1"
              to="100"
              dur="1.2s"
              repeatCount="indefinite"
              calcMode="discrete"
              values="1;14;27;40;53;66;79;92"
              keyTimes="0;0.143;0.286;0.429;0.571;0.714;0.857;1"
            />
          </feTurbulence>
          <feColorMatrix type="saturate" values="0" in="noise" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-filter)" />
      </svg>
    </div>
  );
}
