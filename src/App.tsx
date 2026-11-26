import { useEffect, useState } from "react";
import "./index.css";

type Theme = "light" | "dark";

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("teenportfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("teenportfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <main className="page" id="top">
      <header className="navbar">
        <a className="brand" href="#top" aria-label="TeenPortfolio bosh sahifa">
          <span className="brand-mark">T</span>
          <span>TeenPortfolio</span>
        </a>

        <nav className="nav-links" aria-label="Asosiy menyu">
          <a href="#features">Imkoniyatlar</a>
          <a href="#preview">Namuna</a>
          <a href="#how-it-works">Qanday ishlaydi?</a>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-button"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={theme === "light" ? "Tungi rejim" : "Yorug‘ rejim"}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <a className="nav-button" href="#preview">
            Namunani ko‘rish
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Yosh ijodkorlar uchun portfolio platformasi
          </p>

          <h1>
            Sening mahorating
            <br />
            <span>ko‘rinishga loyiq.</span>
          </h1>

          <p className="lead">
            Loyihalaringni bir joyga jamla, nimalarga qodir ekaningni ko‘rsat
            va kelajakdagi imkoniyatlarga ilk qadamni qo‘y.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#preview">
              Portfolio namunasini ko‘r <span aria-hidden="true">→</span>
            </a>
            <a className="secondary-button" href="#features">
              Imkoniyatlarni bilish
            </a>
          </div>

          <p className="hero-note">
            O‘quvchilar va yangi ijodkorlar uchun yaratilmoqda
          </p>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-glow" />
          <div className="art-card art-card-back">
            <span className="art-tag">IJOD · O‘SISH · IMKONIYAT</span>
            <div className="art-lines">
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="art-card art-card-front">
            <div className="art-avatar">A</div>
            <div className="art-profile-lines">
              <i />
              <i />
            </div>
            <div className="art-skill-row">
              <span>HTML</span>
              <span>CSS</span>
              <span>JS</span>
            </div>
            <div className="art-project">
              <span className="art-project-icon">✦</span>
              <span />
              <span />
            </div>
          </div>

          <div className="art-sparkle sparkle-one">✦</div>
          <div className="art-sparkle sparkle-two">✳</div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <p className="section-kicker">HAMMASI BIR JOYDA</p>
          <h2>O‘z ishingni ko‘rsatish osonroq</h2>
          <p>
            Kerakli ishlaringni tartibla va boshqalar bilan ulashishga tayyor
            portfolio yarat.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon">✦</span>
            <h3>Shaxsiy profil</h3>
            <p>
              O‘zing haqingda qisqacha yoz, ko‘nikmalaringni ko‘rsat va
              portfolio manzilingni ulash.
            </p>
            <a className="card-link" href="#preview">
              Profil namunasini ko‘r <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="feature-card">
            <span className="feature-icon feature-icon-blue">▧</span>
            <h3>Loyihalaring</h3>
            <p>
              Dasturlash, dizayn, video yoki boshqa ishlaringni rasmlar va
              havolalar bilan namoyish et.
            </p>
            <a className="card-link" href="#preview">
              Loyiha namunalarini ko‘r <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="feature-card">
            <span className="feature-icon feature-icon-orange">↗</span>
            <h3>Oson ulashish</h3>
            <p>
              Portfolio sahifangni do‘stlaringga, ustozlaringga yoki kelajakdagi
              hamkorlaringga yubor.
            </p>
            <a className="card-link" href="#how-it-works">
              Qanday ishlashini ko‘r <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </section>

      <section className="preview-section" id="preview">
        <div className="section-heading">
          <p className="section-kicker">PORTFOLIO NAMUNASI</p>
          <h2>Mana shunday ko‘rinishi mumkin</h2>
          <p>
            Bu hozircha namunaviy profil — portfolio yaratish funksiyasi keyin
            qo‘shiladi.
          </p>
        </div>

        <article className="portfolio-card">
          <div className="portfolio-top">
            <div className="profile-avatar">A</div>
            <div className="profile-info">
              <p className="sample-label">NAMUNAVIY PROFIL</p>
              <h3>Ali Karimov</h3>
              <p className="profile-role">Yosh dasturchi · O‘zbekiston</p>
            </div>
            <span className="profile-badge">Ijodkor</span>
          </div>

          <p className="profile-bio">
            Yangi g‘oyalarni o‘rganishni va foydali raqamli loyihalar yaratishni
            yoqtiraman.
          </p>

          <div className="skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>

          <div className="portfolio-divider" />

          <div className="projects-heading">
            <h4>Loyihalar</h4>
            <span>2 ta namuna</span>
          </div>

          <div className="project-grid">
            <article className="project-card">
              <div className="project-art project-art-green">
                <span>01</span>
                <span className="project-art-symbol">⌘</span>
              </div>
              <div className="project-content">
                <h5>Portfolio Web App</h5>
                <p>Shaxsiy ishlarni namoyish qilish uchun sayt.</p>
                <span className="project-tech">React · TypeScript</span>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art project-art-purple">
                <span>02</span>
                <span className="project-art-symbol">◈</span>
              </div>
              <div className="project-content">
                <h5>Mobile Design</h5>
                <p>Mobil ilova uchun zamonaviy interfeys namunasi.</p>
                <span className="project-tech">Figma · UI/UX</span>
              </div>
            </article>
          </div>
        </article>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section-heading">
          <p className="section-kicker">BOSHLASH OSON</p>
          <h2>Portfolio sari uch qadam</h2>
        </div>

        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <h3>Profilingni tayyorla</h3>
            <p>Isming, qisqa tanishtiruving va ko‘nikmalaringni yoz.</p>
            <a className="card-link" href="#preview">
              Profil namunasini ko‘r <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="step-card">
            <span className="step-number">02</span>
            <h3>Ishlaringni qo‘sh</h3>
            <p>Loyihalaringni qisqacha tushuntirib, havolalarini joyla.</p>
            <a className="card-link" href="#preview">
              Loyihalarni ko‘r <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="step-card">
            <span className="step-number">03</span>
            <h3>Ulashishni boshlash</h3>
            <p>Portfolio sahifangni boshqalarga yuborib, ishingni ko‘rsat.</p>
            <a className="card-link" href="#top">
              Sahifa boshiga qayt <span aria-hidden="true">↑</span>
            </a>
          </article>
        </div>
      </section>

      <section className="closing-cta">
        <div>
          <p className="section-kicker">BIRINCHI QADAMINGNI QO‘Y</p>
          <h2>Yaxshi ishlaring ko‘rinmay qolmasin.</h2>
          <p>
            TeenPortfolio MVP bosqichida. Hozircha bu sahifa loyiha namunasidir.
          </p>
        </div>

        <a
          className="primary-button"
          href="https://github.com/boriyxon7/teenportfolio"
          target="_blank"
          rel="noopener noreferrer"
        >
          Loyihani GitHub’da ko‘r <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">T</span>
          <span>TeenPortfolio</span>
        </a>

        <p>Yosh ijodkorlar uchun. Birinchi versiya ishlab chiqilmoqda.</p>

        <a
          className="footer-github"
          href="https://github.com/boriyxon7/teenportfolio"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
      </footer>
    </main>
  );
}

export default App;