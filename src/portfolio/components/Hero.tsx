const NAME = 'S Dolakrishnan.'

function Hero() {
  return (
    <section className="hero" id="home">
      <h1 className="hero-title">
        <span className="line-hi">Hi, I'm</span>
        <span className="line-name">
          {NAME.split('').map((c, i) => (
            <span
              key={i}
              className="nc"
              style={{ animationDelay: `${0.3 + i * 0.055}s` }}
            >
              {c === ' ' ? '\u00a0' : c}
            </span>
          ))}
        </span>
      </h1>
      <p className="hero-sub">
        Building Android apps where design meets performance — specialised in Kotlin,
        Jetpack Compose &amp; Media3/ExoPlayer.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn-p">
          View Work
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
        <a href="#about" className="btn-g">About Me</a>
      </div>
      <div className="scroll-hint">
        <svg width="88" height="88" viewBox="0 0 88 88">
          <defs>
            <path id="ct" d="M44,44 m-30,0 a30,30 0 1,1 60,0 a30,30 0 1,1 -60,0" />
          </defs>
          <text fill="rgba(255,255,255,.28)" fontSize="9.2" fontFamily="Manrope,sans-serif" fontWeight="700" letterSpacing="3">
            <textPath href="#ct">· scroll down · scroll down ·</textPath>
          </text>
        </svg>
        <div className="s-mouse"></div>
      </div>
    </section>
  )
}

export default Hero
