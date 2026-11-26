function App() {
  return (
    <main className="page">
      <header className="header">
        <a className="logo" href="#">
          <span className="logo-icon">T</span>
          TeenPortfolio
        </a>
        <a className="login-link" href="#start">
          Boshlash
        </a>
      </header>

      <section className="hero">
        <div className="badge">Yosh ijodkorlar uchun portfolio</div>

        <h1>
          Your skills
          <br />
          deserve to be <span>seen.</span>
        </h1>

        <p className="description">
          Build your portfolio. Show your projects. Start your journey.
          <br />
          Ishlaringni bir joyga jamla va o‘z yo‘lingni boshla.
        </p>

        <a className="button" href="#start">
          Portfolio yaratish <span aria-hidden="true">→</span>
        </a>

        <div className="example-card">
          <div className="avatar">A</div>
          <div>
            <strong>Ali Karimov</strong>
            <p>Young Developer · Uzbekistan</p>
          </div>
        </div>
      </section>

      <footer id="start">
        TeenPortfolio — yosh ijodkorlar uchun.
      </footer>
    </main>
  );
}

export default App;