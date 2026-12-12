
const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-intro">Hi, I'm Mansi.</p>

          <h1>
            Software Developer
            <span> building for the web.</span>
          </h1>

          <p className="hero-role">
            Full-Stack Web Development <span>•</span> Exploring AI
          </p>

          <p className="hero-description">
            I build full-stack web applications and am expanding my skills in
            AI-powered systems, with a focus on learning through practical
            projects.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>

            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Mansi06Salar"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <span>/</span>

            <a href="#linkedin">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow"></div>

          <div className="hero-image-wrapper">
            <div
              style={{
                height: "100%",
                minHeight: "400px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "32px",
                fontFamily: '"Courier New", monospace',
                fontSize: "0.9rem",
                lineHeight: "2",
                color: "#c8cfdd",
              }}
            >
              <p style={{ color: "#8b7cff" }}>
                // A little about me
              </p>

              <p>
                <span style={{ color: "#a99eff" }}>const</span> developer = {"{"}
              </p>

              <p style={{ paddingLeft: "20px" }}>
                name: <span style={{ color: "#91d7a5" }}>"Mansi"</span>,
              </p>

              <p style={{ paddingLeft: "20px" }}>
                role: <span style={{ color: "#91d7a5" }}>"Software Developer"</span>,
              </p>

              <p style={{ paddingLeft: "20px" }}>
                interests: [
              </p>

              <p style={{ paddingLeft: "40px", color: "#91d7a5" }}>
                "Full-Stack Development",
              </p>

              <p style={{ paddingLeft: "40px", color: "#91d7a5" }}>
                "Artificial Intelligence",
              </p>

              <p style={{ paddingLeft: "20px" }}>
                ],
              </p>

              <p style={{ paddingLeft: "20px" }}>
                mindset: <span style={{ color: "#91d7a5" }}>"Always learning"</span>
              </p>

              <p>{"};"}</p>

              <p style={{ marginTop: "24px", color: "#7c6cff" }}>
                // Building, learning, improving.
              </p>
            </div>
          </div>

          <div className="hero-code-tag hero-code-tag-top">
            &lt;developer /&gt;
          </div>

          <div className="hero-code-tag hero-code-tag-bottom">
            React · Node · AI
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
