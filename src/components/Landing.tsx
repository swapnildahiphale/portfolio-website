import "./styles/Landing.css";

const Landing = ({ showPoster = false }: { showPoster?: boolean }) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <p className="landing-greet">Hello! I'm</p>
            <h1>
              SWAPNIL
              <br />
              <span>DAHIPHALE</span>
            </h1>
          </div>
          <div className="landing-info">
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Build</div>
              <div className="landing-h2-2">Scale</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Agentic AI</div>
              <div className="landing-h2-info-1">Infrastructure</div>
              <div className="landing-h2-info-2">Reliability</div>
            </h2>
          </div>
        </div>
        {showPoster && (
          <img
            className="landing-poster"
            src="/images/character-poster.webp"
            alt="3D illustration of Swapnil Dahiphale"
            // React 18 DOM only forwards the lowercase attribute; the JSX prop
            // is typed in React 19, so spread it past the 18.x typings.
            {...{ fetchpriority: "high" }}
          />
        )}
      </div>
    </>
  );
};

export default Landing;
