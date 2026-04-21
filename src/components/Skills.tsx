type Tag = { name: string; hi?: boolean }
type SkillCard = { label: string; tags: Tag[] }

const SKILLS: SkillCard[] = [
  { label: 'Languages', tags: [{ name: 'Kotlin', hi: true }, { name: 'Java', hi: true }] },
  { label: 'UI / UX', tags: [{ name: 'Jetpack Compose', hi: true }, { name: 'XML Layouts' }, { name: 'Material Design 3' }] },
  {
    label: 'Android Core',
    tags: [
      { name: 'Android SDK' }, { name: 'ViewModel' }, { name: 'Navigation' },
      { name: 'Paging' }, { name: 'WorkManager' }, { name: 'DataStore' },
      { name: 'Lifecycle' }, { name: 'WebView' }, { name: 'FCM' },
    ],
  },
  { label: 'Architecture', tags: [{ name: 'Clean Architecture', hi: true }, { name: 'MVVM', hi: true }, { name: 'MVC' }] },
  { label: 'Async & DI', tags: [{ name: 'Coroutines', hi: true }, { name: 'Flow', hi: true }, { name: 'Hilt', hi: true }, { name: 'Dagger' }] },
  { label: 'Media', tags: [{ name: 'Media3 / ExoPlayer', hi: true }] },
  { label: 'Networking', tags: [{ name: 'Retrofit' }, { name: 'OkHttp' }, { name: 'Volley' }, { name: 'REST APIs' }] },
  { label: 'Database', tags: [{ name: 'Room' }, { name: 'SQLite' }, { name: 'DataStore' }, { name: 'SharedPreferences' }] },
  {
    label: 'Testing & Tools',
    tags: [
      { name: 'JUnit' }, { name: 'Mockito' }, { name: 'Firebase' },
      { name: 'Crashlytics' }, { name: 'Google Maps' }, { name: 'Coil' },
      { name: 'Glide' }, { name: 'Git' },
    ],
  },
]

function Skills() {
  return (
    <section id="skills">
      <div className="sec-tag">Technical Skills</div>
      <h2 className="sh reveal">What I Work With</h2>
      <div className="sk-grid reveal">
        {SKILLS.map((card) => (
          <div className="sk-card" key={card.label}>
            <div className="sk-lbl">{card.label}</div>
            <div className="tags">
              {card.tags.map((t) => (
                <span key={t.name} className={`tag${t.hi ? ' hi' : ''}`}>{t.name}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
