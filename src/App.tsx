import { useEffect, useState } from "react";
import "./index.css";

type Theme = "light" | "dark";

function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <main className="page">
      <nav className="navbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="TeenPortfolio home">
          <span className="brand-mark">T</span>
          <span>TeenPortfolio</span>
        </a>

        <div className="nav-actions">
          <button
            className="theme-button"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <a className="nav-button" href="#start">
            Portfolio yaratish
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <p className="eyebrow">Yosh ijodkorlar uchun portfolio platformasi</p>

        <h1>
          Sening ko‘nikmalaring
          <br />
          <span>ko‘rinishga loyiq.</span>
        </h1>

        <p className="lead">
          Loyihalaringni bir joyga jamla, o‘z qobiliyatlaringni ko‘rsat
          va kelajakdagi imkoniyatlarga ilk qadamni qo‘y.
        </p>

        <div className="hero-actions" id="start">
          <a className="primary-button" href="mailto:hello@teenportfolio.uz">
            Hozir boshlash <span aria-hidden="true">→</span>
          </a>
          <a className="secondary-button" href="#projects">
            Loyihalarni ko‘rish
          </a>
        </div>

        <div className="preview" id="projects">
          <div className="preview-top">
            <div className="mini-avatar">A</div>
            <div>
              <strong>Ali Karimov</strong>
              <p>Frontend Developer</p>
            </div>
          </div>

          <div className="project-grid">
            <article>
              <span className="project-number">01</span>
              <h2>Portfolio Web App</h2>
              <p>React · TypeScript</p>
            </article>
            <article>
              <span className="project-number">02</span>
              <h2>Mobile Design</h2>
              <p>Figma · UI/UX</p>
            </article>
          </div>

          <a
            className="secondary-button"
            href="https://github.com/boriyxon7/teenportfolio"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repozitoriyasini ko‘rish <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}

export default App;