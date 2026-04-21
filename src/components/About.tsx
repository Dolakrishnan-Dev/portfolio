function About() {
  return (
    <section id="about">
      <div className="sec-tag">About Me</div>
      <div className="about-g reveal">
        <div className="about-photo">
          <div className="ring r1"></div>
          <div className="ring r2"></div>
          <div className="av">SD</div>
        </div>
        <div className="about-txt">
          <p>I build Android apps where design meets performance.</p>
          <p>Currently leading Android at Kynhood Technologies, shipping media-rich experiences for the KYN social platform.</p>
          <p className="sub">
            5+ years crafting native Android experiences with Kotlin, Jetpack Compose, Media3/ExoPlayer,
            and Clean Architecture — from hyperlocal social apps to large-scale retail platforms serving millions of users.
          </p>
          <div className="about-acts">
            <a href="#summary" className="btn-p">
              My Summary
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
            <a href="#projects" className="btn-g">See Projects</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
