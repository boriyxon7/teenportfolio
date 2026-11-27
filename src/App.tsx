import { useEffect, useState, type FormEvent } from "react";
import "./index.css";
import { supabase } from "./supabaseClient";




type Theme = "light" | "dark";
type View = "home" | "login" | "signup";

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === "light") {
    return (
      <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M20.2 15.6A8.3 8.3 0 0 1 8.4 3.8 8.5 8.5 0 1 0 20.2 15.6Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem("teenportfolio-theme") === "dark"
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });

  const [view, setView] = useState<View>("home");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("teenportfolio-theme", theme);
    } catch {
      // localStorage mavjud bo‘lmasa ham sahifa ishlashda davom etadi.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  function goTo(nextView: View) {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (view !== "home") {
    return (
      <main className="auth-page">
        <AuthView
          mode={view}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={goTo}
        />
      </main>
    );
  }

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <button
          className="wordmark"
          type="button"
          onClick={() => goTo("home")}
          aria-label="Bosh sahifa"
        >
          <span className="wordmark-symbol">
            <i />
          </span>
          <span>TeenPortfolio</span>
        </button>

        <nav className="topnav" aria-label="Asosiy menyu">
          <a href="#possibilities">Imkoniyatlar</a>
          <a href="#story">Yo‘nalishlar</a>
          <a href="#showcase">Namuna</a>
        </nav>

        <div className="top-actions">
          <button
            className="icon-button glass-button"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Tungi rejimni yoqish"
                : "Yorug‘ rejimni yoqish"
            }
            title={theme === "light" ? "Tungi rejim" : "Yorug‘ rejim"}
          >
            <ThemeIcon theme={theme} />
          </button>

          <button
            className="text-button glass-button"
            type="button"
            onClick={() => goTo("login")}
          >
            Kirish
          </button>

          <button
            className="create-button"
            type="button"
            onClick={() => goTo("signup")}
          >
            Ro‘yxatdan o‘tish
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </header>

      <section className="intro" id="top">
        <div className="intro-copy">
          <div className="status-pill">
            <span className="status-dot" />
            Yosh ijodkorlar uchun maxsus maydon
          </div>

          <h1>
            Ijodingni
            <br />
            <em>portfolioga</em>
            <br />
            aylantir.
          </h1>

          <p>
            Biror yerda unutmay qoladigan ishlaringni bir joyga yig‘,
            o‘z uslubing bilan tanishtir va kelajak imkoniyatlarini och.
          </p>

          <div className="intro-actions">
            <button
              className="create-button create-button-large"
              type="button"
              onClick={() => goTo("signup")}
            >
              Yaratishni boshlash
              <span aria-hidden="true">→</span>
            </button>

            <a className="glass-button explore-button" href="#showcase">
              Profilni ko‘rish
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="showpiece" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <article className="profile-float profile-float-main">
            <div className="profile-float-top">
              <div className="mini-avatar">M</div>
              <div>
                <small>Portfolio</small>
                {}
                <strong>Madina Karimova</strong>
              </div>
              <span className="online-mark" />
            </div>

            <div className="profile-wave">
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="mini-tags">
              <span>Vibe Coding</span>
              <span>React</span>
              <span>Design</span>
            </div>
          </article>

          <article className="project-float project-float-one">
            <div className="float-card-top">
              <span className="project-kicker">LOYIHA · 01</span>
              <span className="project-status" aria-hidden="true">
                ✦
              </span>
            </div>

            <div className="project-preview preview-green">
              <span>⌁</span>
              <small>NATURE</small>
            </div>

            <strong>Eco App</strong>
            <span className="project-caption">Tabiat uchun mobil ilova</span>
          </article>

          <article className="project-float project-float-two">
            <div className="float-card-top">
              <span className="project-kicker">LOYIHA · 02</span>
              <span className="project-status" aria-hidden="true">
                ✦
              </span>
            </div>

            <div className="project-preview preview-blue">
              <span>◈</span>
              <small>VISUAL</small>
            </div>

            <strong>Visual World</strong>
            <span className="project-caption">Raqamli dizayn loyihasi</span>
          </article>

          <div className="float-spark spark-one">✦</div>
          <div className="float-spark spark-two">✦</div>
        </div>
      </section>

      <section className="marquee" aria-label="Platforma imkoniyatlari">
        <div>
          <span>O‘z profiling</span>
          <i>✦</i>
          <span>Loyihalar uchun oyna</span>
          <i>✦</i>
          <span>Bir havola bilan ulash</span>
          <i>✦</i>
          <span>Sening kashfiyoting</span>
        </div>
      </section>

      <section className="possibilities" id="possibilities">
        <div className="section-heading">
          <p>01 — IMKONIYATLAR</p>
          <h2>Mahoratingni ularga ko‘rsatadigan vositalar.</h2>
        </div>

        <div className="possibility-grid">
          <article className="possibility-card possibility-wide">
            <div className="card-number">01</div>

            <div className="card-copy">
              <span className="card-label">Profil</span>
              <h3>Seni o‘ziga xos ko‘rsatuvchi sahifa.</h3>
              <p>
                Isming, yo‘nalishing, hikoyang va ko‘nikmalaringni bitta
                jonli sahifaga joylashtir.
              </p>
            </div>

            <div className="identity-orb">
              <div>MP</div>
              <span />
            </div>
          </article>

          <article className="possibility-card">
            <div className="card-number">02</div>
            <span className="card-label">Loyihalar</span>
            <h3>Har bir ishga alohida sahifa.</h3>
            <p>
              Jarayonni, natijani va o‘zing qo‘llagan texnologiyani namoyish et.
            </p>

            <div className="stacked-screens">
              <span />
              <span />
              <span />
            </div>
          </article>

          <article className="possibility-card">
            <div className="card-number">03</div>
            <span className="card-label">Ulashish</span>
            <h3>Bir havola, butun portfolio.</h3>
            <p>
              Profilingni do‘st, ustoz yoki loyiha egalariga tezda yubor.
            </p>

            <div className="share-orb">
              <span>↗</span>
            </div>
          </article>
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="section-heading">
          <p>02 — YO‘NALISH</p>
          <h2>Bir qarashda o‘zingni, uch qadamda natijani yarat.</h2>
        </div>

        <div className="story-steps">
          <article>
            <div className="story-visual visual-profile">
              <span>A</span>
            </div>
            <div>
              <small>01</small>
              <h3>Profil yarat</h3>
              <p>Tanishtiruv, ko‘nikmalaring va mahoratingni kiriting.</p>
            </div>
          </article>

          <article>
            <div className="story-visual visual-project">
              <span>⌘</span>
            </div>
            <div>
              <small>02</small>
              <h3>Ishlarni qo‘sh</h3>
              <p>Eng yaxshi ishlaringni surat, matn va havola bilan joyla.</p>
            </div>
          </article>

          <article>
            <div className="story-visual visual-share">
              <span>↗</span>
            </div>
            <div>
              <small>03</small>
              <h3>Dunyo bilan ulash</h3>
              <p>Bir havola yordamida yaratganingni ko‘rsat.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="showcase" id="showcase">
        <div className="showcase-heading">
          <div>
            <p>03 — NAMUNA</p>
            <h2>Realroq ko‘rinish. O‘zingga mos uslub.</h2>
          </div>

          <button
            className="text-button glass-button"
            type="button"
            onClick={() => goTo("signup")}
          >
            O‘z portfolioingni yarat
          </button>
        </div>

        <article className="showcase-card">
          <div className="showcase-profile">
            <div className="showcase-avatar">A</div>
            <div>
              <small>NAMUNAVIY PROFIL</small>
              <h3>Ali Karimov</h3>
              <p>Yosh dasturchi · O‘zbekiston</p>
            </div>
          </div>

          <p className="showcase-bio">
            Yangi g‘oyalarni o‘rganishni va foydali raqamli loyihalar
            yaratishni yoqtiraman.
          </p>

          <div className="showcase-skills">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
          </div>

          <div className="showcase-projects">
            <article>
              <div className="showcase-project-art art-one">
                <span>01</span>
                <b>⌘</b>
              </div>
              <div>
                <h4>Portfolio Web App</h4>
                <p>Shaxsiy ishlarni namoyish qilish uchun sayt.</p>
              </div>
            </article>

            <article>
              <div className="showcase-project-art art-two">
                <span>02</span>
                <b>◈</b>
              </div>
              <div>
                <h4>Mobile Design</h4>
                <p>Mobil ilova uchun zamonaviy interfeys.</p>
              </div>
            </article>
          </div>
        </article>
      </section>

      <section className="closing">
        <div>
          <p>QADAMINGNI BUGUNOQ QO‘Y</p>
          <h2>Ishlaring ko‘rinmay qolmasin.</h2>
        </div>

        <button
          className="create-button create-button-large"
          type="button"
          onClick={() => goTo("signup")}
        >
          O‘z sahifangni boshlash
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <footer className="footer">
        <button className="wordmark" type="button" onClick={() => goTo("home")}>
          <span className="wordmark-symbol">
            <i />
          </span>
          <span>TeenPortfolio</span>
        </button>

        <p>Yosh ijodkorlar uchun yaratilgan. · Since 2026</p>

        {}
        <a
          href="https://github.com/boriyxon7"
          target="_blank"
          rel="noopener noreferrer"
        >
          CEO · boriyxon7 ↗
        </a>
      </footer>
    </main>
  );
}

function AuthView({
  mode,
  theme,
  onToggleTheme,
  onNavigate,
}: {
  mode: "login" | "signup";
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (view: View) => void;
}) {
  const isSignup = mode === "signup";
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setMessage("");

  const formData = new FormData(event.currentTarget);
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const name = String(formData.get("name") ?? "").trim();

  const result = isSignup
    ? await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      })
    : await supabase.auth.signInWithPassword({
        email,
        password,
      });

  if (result.error) {
    setMessage(result.error.message);
    return;
  }

  if (isSignup && !result.data.session) {
    setMessage("Ro‘yxatdan o‘tish muvaffaqiyatli. Emailingizni tasdiqlang.");
    return;
  }

  setMessage(isSignup ? "Hisob yaratildi!" : "Muvaffaqiyatli kirdingiz!");
  onNavigate("home");
}

  return (
    <section className="auth-layout">
      <aside className="auth-aside">
        <div className="auth-rings" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <button
          className="wordmark auth-wordmark"
          type="button"
          onClick={() => onNavigate("home")}
        >
          <span className="wordmark-symbol">
            <i />
          </span>
          <span>TeenPortfolio</span>
        </button>

        <div className="auth-aside-copy">
          <p>O‘ZINGIZNI KO‘RSATING</p>
          <h2>
            Ijoding
            <br />
            bu sening
            <br />
            <em>portfoliong.</em>
          </h2>
        </div>

        <span className="auth-star" aria-hidden="true">
          ✦
        </span>
      </aside>

      <div className="auth-main">
        <header className="auth-header">
          <button
            className="auth-back glass-button"
            type="button"
            onClick={() => onNavigate("home")}
          >
            ← Bosh sahifa
          </button>

          <button
            className="icon-button glass-button"
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "light"
                ? "Tungi rejimni yoqish"
                : "Yorug‘ rejimni yoqish"
            }
          >
            <ThemeIcon theme={theme} />
          </button>
        </header>

        <form className="auth-form" onSubmit={submit}>
          <p className="auth-kicker">
            {isSignup ? "YANGI HISOB" : "QAYTGANING BILAN"}
          </p>

          <h1>{isSignup ? "Ro‘yxatdan o‘tish" : "Xush kelibsiz"}</h1>

          <p className="auth-lead">
            {isSignup
              ? "O‘zingizga maxsus portfolio maydonini oching."
              : "Hisobingizni davom ettirish uchun ma’lumotlarni kiriting."}
          </p>

          {isSignup && (
            <label>
              <span>Ismingiz</span>
              <input
                type="text"
                name="name"
                placeholder="Masalan, Madina"
                autoComplete="name"
                required
              />
            </label>
          )}

          <label>
            <span>Email</span>
            <input
              type="email"
              name="email"
              placeholder="siz@example.com"
              autoComplete="email"
              required
            />
          </label>

          <label>
            <span>Parol</span>
            <input
              type="password"
              name="password"
              placeholder="Kamida 6 ta belgi"
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={6}
              required
            />
          </label>

          <button className="create-button auth-submit" type="submit">
            {isSignup ? "Hisob yaratish" : "Kirish"}
            <span aria-hidden="true">→</span>
          </button>

          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}

          <p className="auth-switch">
            {isSignup ? "Hisobingiz bormi?" : "Hisobingiz yo‘qmi?"}{" "}
            <button
              type="button"
              onClick={() => {
                setMessage("");
                onNavigate(isSignup ? "login" : "signup");
              }}
            >
              {isSignup ? "Kirish" : "Ro‘yxatdan o‘tish"}
            </button>
          </p>
        </form>
      </div>
    </section>
  );
}

export default App;