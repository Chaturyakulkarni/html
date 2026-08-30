import "./Hero.css";

function Hero() {
  function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "Good Morning";
    }

    if (hour < 17) {
      return "Good Afternoon";
    }

    return "Good Evening";
  }

  return (
    <section className="hero-section" id="hero">
      <h1>{getGreeting()}, I'm Chaturya K 👋</h1>

      <p className="tagline">
        I'm a passionate web developer from Bengaluru
      </p>

      <div className="hero-button">
        <a href="#projects" className="btn btn-primary">
          View My Projects
        </a>

        <a href="#contact" className="btn btn-secondary">
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;