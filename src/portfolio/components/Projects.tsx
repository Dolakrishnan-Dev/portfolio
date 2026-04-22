import { useState } from 'react'
import { Link } from 'react-router-dom'

type Tag = { name: string; hi?: boolean }
type Project = {
  num: string
  name: string
  desc: string
  tags: Tag[]
  link?: { href: string; label: string }
}

const COMPANY: Project[] = [
  {
    num: '/01',
    name: 'KYN — Hyperlocal Social',
    desc: 'Flagship Android app at Kynhood Technologies. A hyperlocal social network for neighbourhood discovery, live streaming, and short-form vertical video. Built and owned the Media3/ExoPlayer pipeline with player instance recycling and prefetch for smooth feed scrolling.',
    tags: [
      { name: 'Kotlin', hi: true }, { name: 'Jetpack Compose', hi: true },
      { name: 'Media3/ExoPlayer', hi: true }, { name: 'Hilt' },
      { name: 'Coroutines & Flow' }, { name: 'Clean Architecture' },
    ],
  },
  {
    num: '/02',
    name: "Lowe's Consumer App",
    desc: "Large-scale home improvement retail app serving millions of users. Collaborated with 100+ engineers to ship features end-to-end. Led migration of legacy XML/Java screens to Jetpack Compose under MVVM; integrated FCM, Firebase Analytics, and Google Analytics.",
    tags: [
      { name: 'Kotlin', hi: true }, { name: 'Jetpack Compose', hi: true },
      { name: 'Java' }, { name: 'MVVM' }, { name: 'FCM' },
      { name: 'Firebase Analytics' }, { name: 'Google Analytics' },
    ],
  },
  {
    num: '/03',
    name: 'Milagrow POS',
    desc: 'Restaurant point-of-sale Android app. Enables table booking, order taking, and real-time kitchen routing. Designed CRM features and integrated a cloud backend for live sync across all POS devices.',
    tags: [
      { name: 'Kotlin' }, { name: 'REST APIs' }, { name: 'Real-time Sync' },
      { name: 'CRM' }, { name: 'Agile' },
    ],
  },
]

const PERSONAL: Project[] = [
  {
    num: '/01',
    name: 'YourPlayer',
    desc: 'Feature-rich offline video player built on Media3/ExoPlayer. Custom audio processing pipeline with software volume amplification up to 200%, crash-resilient playback with graceful fallbacks across device manufacturers, and smooth multi-step permission onboarding via Accompanist.',
    tags: [
      { name: 'Kotlin', hi: true }, { name: 'Jetpack Compose', hi: true },
      { name: 'Media3/ExoPlayer', hi: true }, { name: 'Hilt' },
      { name: 'Room' }, { name: 'DataStore' }, { name: 'Accompanist' },
    ],
    link: { href: '/yourplayer', label: 'View Project' },
  },
  {
    num: '/02',
    name: 'YourMusic',
    desc: 'A polished 100% offline music player. Organises and plays audio files from on-device storage or SD card. Clean Compose UI, Room-backed library management, and production-grade observability via Firebase Analytics & Crashlytics.',
    tags: [
      { name: 'Kotlin', hi: true }, { name: 'Jetpack Compose', hi: true },
      { name: 'Media3/ExoPlayer' }, { name: 'Room' }, { name: 'MVVM' },
      { name: 'Firebase' }, { name: 'Coil' },
    ],
    link: { href: '/yourmusic', label: 'View Project' },
  },
]

type TabKey = 'company' | 'personal'

function ProjectItem({ project }: { project: Project }) {
  return (
    <div className="proj-item reveal in">
      <div>
        <div className="proj-num">{project.num}</div>
        <div className="proj-name">{project.name}</div>
        <p className="proj-desc">{project.desc}</p>
        <div className="proj-tags">
          {project.tags.map((t) => (
            <span key={t.name} className={`tag${t.hi ? ' hi' : ''}`}>{t.name}</span>
          ))}
        </div>
        {project.link && (
          <Link to={project.link.href} className="proj-link">
            {project.link.label}
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </Link>
        )}
      </div>
      <div className="proj-num-big">{project.num}</div>
    </div>
  )
}

function Projects() {
  const [tab, setTab] = useState<TabKey>('company')
  const list = tab === 'company' ? COMPANY : PERSONAL

  return (
    <section id="projects">
      <div className="sec-tag">Projects</div>
    
      <div className="proj-tabs reveal">
        <button
          className={`proj-tab${tab === 'company' ? ' active' : ''}`}
          onClick={() => setTab('company')}
        >
          Company
        </button>
        <button
          className={`proj-tab${tab === 'personal' ? ' active' : ''}`}
          onClick={() => setTab('personal')}
        >
          Personal
        </button>
      </div>

      <div className="proj-pane active">
        {list.map((p) => <ProjectItem key={p.name} project={p} />)}
      </div>
    </section>
  )
}

export default Projects
