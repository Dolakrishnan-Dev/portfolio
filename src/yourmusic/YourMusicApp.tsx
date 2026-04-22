import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './yourmusic-globals.css'

export default function YourMusicApp() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const waveBgRef = useRef<HTMLDivElement>(null)
  const waveDivRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Cursor
    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) { cursorRef.current.style.left = e.clientX + 'px'; cursorRef.current.style.top = e.clientY + 'px' }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + 'px'; ringRef.current.style.top = e.clientY + 'px' }
    }
    document.addEventListener('mousemove', onMove)

    // Nav scroll
    const onScroll = () => { navRef.current?.classList.toggle('scrolled', window.scrollY > 60) }
    window.addEventListener('scroll', onScroll)

    // Reveal
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target) } })
    }, { threshold: 0.12 })
    document.querySelectorAll('.ym-root .reveal').forEach(el => observer.observe(el))

    // Waveform hero bars
    if (waveBgRef.current) {
      for (let i = 0; i < 80; i++) {
        const b = document.createElement('div')
        b.className = 'bar'
        const h = 0.2 + Math.random() * 0.8
        b.style.setProperty('--h', String(h))
        b.style.height = (20 + Math.random() * 180) + 'px'
        b.style.animationDelay = (Math.random() * 2) + 's'
        b.style.animationDuration = (1.5 + Math.random() * 1.5) + 's'
        waveBgRef.current.appendChild(b)
      }
    }

    // Waveform divider
    if (waveDivRef.current) {
      const heights = [20,35,50,70,90,110,90,70,50,35,20,30,55,80,100,120,100,80,55,30,20,40,65,90,110,130,110,90,65,40,20,30,55,80,100,120,100,80,55,30,20]
      heights.forEach((h, i) => {
        const b = document.createElement('div')
        b.className = 'b'
        b.style.height = h + 'px'
        b.style.setProperty('--h', (h / 130).toFixed(2))
        b.style.animationDelay = (i * 0.04) + 's'
        b.style.animationDuration = (1.6 + Math.random() * 1.2) + 's'
        waveDivRef.current!.appendChild(b)
      })
    }

    return () => {
      document.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="ym-root">
      <div className="ym-cursor" ref={cursorRef} />
      <div className="ym-cursor-ring" ref={ringRef} />

      {/* NAV */}
      <nav ref={navRef}>
        <a className="nav-logo" href="#hero">YOUR<span>MUSIC</span></a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#permissions">Permissions</a></li>
          <li><a href="#tech">Tech</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div className="hero-glow" />
        <div className="waveform-bg" ref={waveBgRef} />
        <div className="hero-tag">Offline Music Player · Android</div>
        <h1 className="hero-title">Your Music,<br /><em>Your Way.</em></h1>
        <p className="hero-sub">A beautifully crafted offline music player for Android. No ads. No data collection. Just your music, playing the way it should.</p>
        <div className="hero-actions">
          <a href="https://play.google.com/store/apps/details?id=com.dolakrishnan.yourmusic" className="btn-primary" target="_blank" rel="noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.3.17.64.24.98.21l12.76-11.97L13.03 8.1 3.18 23.76zm16.7-12.03c.54-.31.87-.88.87-1.5s-.33-1.19-.87-1.5L17 7.26 13.5 10.5 17 13.74l2.88-1.97v-.04zM3.03.24C2.7.56 2.5 1.06 2.5 1.7v20.6c0 .64.2 1.14.53 1.46l.08.07L14.17 12.5v-.28L3.11.17l-.08.07z"/></svg>
            Get on Play Store
          </a>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="section-inner">
          <div className="about-grid">
            <div className="about-icon-wrap reveal">
              <div className="app-icon">
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
                  <defs>
                    <linearGradient id="goldGrad" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#f0c96a"/>
                      <stop offset="100%" stopColor="#d4a843"/>
                    </linearGradient>
                  </defs>
                  <rect x="34" y="14" width="3" height="34" rx="1.5" fill="url(#goldGrad)"/>
                  <path d="M37 14 C37 14 52 10 52 20 C52 26 37 24 37 24" fill="url(#goldGrad)" opacity=".9"/>
                  <ellipse cx="28" cy="50" rx="9" ry="6" transform="rotate(-15 28 50)" fill="url(#goldGrad)"/>
                  <line x1="10" y1="30" x2="10" y2="42" stroke="rgba(212,168,67,0.3)" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="16" y1="25" x2="16" y2="47" stroke="rgba(212,168,67,0.4)" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="56" y1="28" x2="56" y2="44" stroke="rgba(212,168,67,0.3)" strokeWidth="2" strokeLinecap="round"/>
                  <line x1="62" y1="33" x2="62" y2="39" stroke="rgba(212,168,67,0.25)" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
            <div className="about-text reveal">
              <div className="sec-label">About the App</div>
              <h2 className="sec-title" style={{fontSize:'2.2rem',marginBottom:'1.5rem'}}>Built for music lovers who value <em style={{color:'var(--gold)',fontStyle:'italic'}}>simplicity</em></h2>
              <p>YourMusic is a <strong>small yet feature-rich offline music player</strong> for Android. It organises and plays the audio files stored on your phone or SD card with zero internet dependency.</p>
              <p>There's no streaming, no subscriptions, no data harvesting — just a beautiful, intuitive interface designed to give you the best local music experience possible.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WAVE DIVIDER */}
      <div className="wave-divider" ref={waveDivRef} />

      {/* FEATURES */}
      <section id="features">
        <div className="section-inner">
          <div className="sec-label reveal">What It Does</div>
          <h2 className="sec-title reveal">Everything you need,<br />nothing you don't.</h2>
          <div className="features-grid">
            {[
              { title: 'Local Music Library', desc: 'Automatically scans your device and SD card to build a complete library of all your audio files, neatly organised by artist, album, and folder.', icon: <path d="M9 18V5l12-2v13"/>, extra: <><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></> },
              { title: 'Smooth Playback', desc: 'Powered by Media3 ExoPlayer, YourMusic delivers smooth, gapless playback across all common audio formats with fine-tuned performance.', icon: <><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0 0"/><path d="M10 8l6 4-6 4V8z" fill="var(--gold)" stroke="none"/></> },
              { title: 'Favourites & Playlists', desc: 'Mark your favourite tracks and create custom playlists — all stored locally on your device with no account required.', icon: <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/> },
              { title: 'Rename Song Files', desc: 'Clean up messy filenames directly within the app. Rename any song file on your device without needing a separate file manager.', icon: <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></> },
              { title: 'Delete Songs', desc: 'Remove unwanted tracks directly from the app. Declutter your music library without switching between apps.', icon: <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></> },
              { title: 'Beautiful UI', desc: 'Crafted with Jetpack Compose, the interface is smooth, modern, and dark — designed for a premium experience that doesn\'t get in the way of your music.', icon: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></> },
            ].map(({ title, desc, icon, extra }) => (
              <div className="feat-card reveal" key={title}>
                <div className="feat-icon">
                  <svg fill="none" stroke="var(--gold)" strokeWidth="1.8" viewBox="0 0 24 24">{icon}{extra}</svg>
                </div>
                <div className="feat-title">{title}</div>
                <p className="feat-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERMISSIONS */}
      <section id="permissions">
        <div className="section-inner">
          <div className="sec-label reveal">Transparency First</div>
          <h2 className="sec-title reveal">What the app<br />accesses — and why.</h2>
          <div className="perm-list reveal">
            <div className="perm-item">
              <div className="perm-badge">
                <svg fill="none" stroke="var(--gold)" strokeWidth="1.8" viewBox="0 0 24 24" width="24" height="24"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>
              </div>
              <div>
                <div className="perm-name">Storage Permission</div>
                <div className="perm-why">Required to scan your device and SD card for audio files, display song information, rename file names, and delete songs from your device. All operations happen locally — nothing leaves your phone.</div>
              </div>
            </div>
          </div>
          <div className="privacy-strip reveal">
            <svg width="28" height="28" fill="none" stroke="var(--gold)" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <p>Firebase Analytics &amp; Crashlytics are used anonymously to improve app stability. <strong>No personal data is ever collected or sold.</strong> The app is fully compliant with COPPA.</p>
          </div>
        </div>
      </section>

      {/* TECH */}
      <section id="tech">
        <div className="section-inner">
          <div className="sec-label reveal">Under the Hood</div>
          <h2 className="sec-title reveal">Built with modern<br />Android tech.</h2>
          <p className="reveal" style={{color:'var(--muted)',maxWidth:'520px',lineHeight:'1.8',marginTop:'1rem'}}>
            YourMusic is built entirely in Kotlin using Jetpack Compose, following MVVM Clean Architecture with a focus on performance, stability, and long-term maintainability.
          </p>
          <div className="tech-tags reveal">
            {['Kotlin','Jetpack Compose','Media3 ExoPlayer'].map(t => <span className="tech-tag hl" key={t}>{t}</span>)}
            {['MVVM Architecture','Room DB','Hilt DI','Coil','Jetpack Libraries','Firebase Analytics','Firebase Crashlytics','Material 3','Coroutines & Flow'].map(t => <span className="tech-tag" key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta">
        <div className="section-inner">
          <div className="sec-label">Available Now</div>
          <h2 className="sec-title reveal">Ready to listen<br />your <em style={{color:'var(--gold)',fontStyle:'italic'}}>way?</em></h2>
          <p className="reveal" style={{color:'var(--muted)',maxWidth:'420px',margin:'1rem auto 0',lineHeight:'1.8'}}>
            Download YourMusic free from the Google Play Store. No account, no subscription, no catch.
          </p>
          <div className="cta-actions reveal">
            <a href="https://play.google.com/store/apps/details?id=com.dolakrishnan.yourmusic" className="btn-primary" target="_blank" rel="noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.3.17.64.24.98.21l12.76-11.97L13.03 8.1 3.18 23.76zm16.7-12.03c.54-.31.87-.88.87-1.5s-.33-1.19-.87-1.5L17 7.26 13.5 10.5 17 13.74l2.88-1.97v-.04zM3.03.24C2.7.56 2.5 1.06 2.5 1.7v20.6c0 .64.2 1.14.53 1.46l.08.07L14.17 12.5v-.28L3.11.17l-.08.07z"/></svg>
              Download on Play Store
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <span>© 2025 YourMusic · Dolakrishnan</span>
        <div style={{display:'flex',gap:'2rem'}}>
          <Link to="/yourmusic/privacypolicy">Privacy Policy</Link>
          <a href="mailto:dolakrishnan.dev@gmail.com">Contact</a>
        </div>
      </footer>
    </div>
  )
}
