type Client = { label: string; bullets: string[] }
type Job = {
  ico: string
  company: string
  role: string
  date: string
  bullets?: string[]
  clients?: Client[]
}

const JOBS: Job[] = [
  {
    ico: 'KYN',
    company: 'Kynhood Technologies Pvt Ltd',
    role: 'Senior Android Developer · Chennai',
    date: 'Apr 2024 — Present',
    bullets: [
      'Lead Android on the flagship KYN app — a hyperlocal social network for neighbourhood discovery and content sharing.',
      'Engineered real-time live streaming and a short-form vertical video feed with player instance recycling and prefetching using Media3 / ExoPlayer.',
      'Own end-to-end delivery: requirements, architecture, Compose UI, API integration, testing, and Play Store rollout.',
      'Mentor junior developers through pair programming, code reviews, and architecture discussions.',
    ],
  },
  {
    ico: 'SST',
    company: 'SoftSuave Technologies',
    role: 'Software Development Engineer, Android · Chennai',
    date: 'Dec 2020 — Mar 2024',
    clients: [
      {
        label: "Client · Lowe's Companies",
        bullets: [
          "Contributed to the Lowe's consumer app — large-scale retail platform for home-improvement products.",
          'Collaborated with a global team of 100+ engineers; migrated legacy XML/Java screens to Jetpack Compose and Kotlin under MVVM.',
          'Integrated FCM, Firebase Analytics, and Google Analytics; conducted code reviews and mentored peers.',
        ],
      },
      {
        label: 'Client · Milagrow',
        bullets: [
          'Built a restaurant POS Android app — table booking, order taking, real-time kitchen routing.',
          'Designed CRM features and integrated cloud backend for real-time sync across POS devices.',
        ],
      },
    ],
  },
]

function Experience() {
  return (
    <section id="experience">
      <div className="sec-tag">Experience</div>
      <h2 className="sh reveal">Where I've Worked</h2>
      <div className="exp-list reveal">
        {JOBS.map((job) => (
          <div className="exp-row" key={job.company}>
            <div className="exp-ico">{job.ico}</div>
            <div className="exp-info">
              <div className="exp-co">{job.company}</div>
              <div className="exp-role">{job.role}</div>
              {job.bullets && (
                <ul className="exp-bullets">
                  {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
              {job.clients?.map((c) => (
                <div key={c.label}>
                  <div className="exp-client-label">{c.label}</div>
                  <ul className="exp-bullets">
                    {c.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="exp-date">{job.date}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
