function Home({ go }) {
  const themes = [
    { eyebrow: 'theme 01', title: 'Learning and education', body: 'Tools that help students learn, revise or teach each other.', tags: ['edtech', 'access'] },
    { eyebrow: 'theme 02', title: 'Health and wellbeing', body: 'Ideas that make it easier to stay well at school and at home.', tags: ['health', 'community'] },
    { eyebrow: 'theme 03', title: 'Sustainability and climate', body: 'Prototype ideas that cut emissions or waste in your school or city.', tags: ['climate', 'energy'] },
  ];
  return <main>
    <section style={{ ...kitStyles.section, paddingTop: 'var(--space-8)' }}>
      <div style={{ ...kitStyles.container, display: 'grid', gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)', gap: 'var(--space-7)', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <DS.Eyebrow>1–7 feb 2027 · online and on campus</DS.Eyebrow>
          <h1 className="display-xl" style={{ margin: 0 }}>Build the future.</h1>
          <p className="body-lg" style={{ ...kitStyles.muted, maxWidth: '60ch' }}>The inter-school hackathon at The International School Bangalore. Bring your team. We'll bring the stage.</p>
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <DS.Button onClick={() => go('register')}>Register your team</DS.Button>
            <DS.Button variant="secondary" onClick={() => go('prizes')}>View prizes</DS.Button>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}><img src={LOGO} alt="TISB Hackathon 2027" width="320" height="320" style={{ maxWidth: '100%', height: 'auto' }} /></div>
      </div>
      <div style={{ ...kitStyles.container, marginTop: 'var(--space-7)' }}>
        <DS.Stats items={[{ value: '₹3,00,000+', label: 'Prize pool' }, { value: '7 days', label: 'Online sprint' }, { value: '2', label: 'Grade categories' }, { value: '3', label: 'Themes' }]} />
      </div>
    </section>
    <section style={kitStyles.section}>
      <div style={kitStyles.container}>
        <SectionHead eyebrow="themes" title="Themes" intro="Pick one. Every theme is open to juniors and seniors." />
        <div style={kitStyles.grid3}>{themes.map((t) => <DS.Card key={t.title} {...t} />)}</div>
      </div>
    </section>
    <section style={kitStyles.section}>
      <div style={{ ...kitStyles.container, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-7)' }}>
        <SectionHead eyebrow="how it works" title="Timeline" intro="A week online, then a day on stage." />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', alignItems: 'flex-start' }}>
          <DS.Timeline items={window.PHASES.slice(0, 3)} />
          <DS.Button variant="ghost" iconEnd={<Icon name="arrow-right" />} onClick={() => go('timeline')}>See the full timeline</DS.Button>
        </div>
      </div>
    </section>
    <section style={{ padding: 'var(--space-9) 0' }}>
      <div style={kitStyles.container}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-7)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-5)', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <DS.Eyebrow>registrations close 31 jan</DS.Eyebrow>
            <h2 className="display-lg" style={{ margin: 0 }}>Bring your team.</h2>
            <p className="body" style={kitStyles.muted}>Teams of two to four, from any school. It's free to enter.</p>
          </div>
          <DS.Button variant="secondary" onClick={() => go('register')}>Register your team</DS.Button>
        </div>
      </div>
    </section>
  </main>;
}
window.PHASES = [
  { state: 'done', eyebrow: 'phase 0 · until 31 jan', title: 'Registration', body: 'Register your team of two to four. Online.' },
  { state: 'current', eyebrow: 'phase 1 · 1–5 feb', title: 'Build and preparation', body: 'Teams pick a theme, scope their idea and start building. Online.' },
  { eyebrow: 'phase 2 · 6 feb, 11:59 pm', title: 'Submission deadline', body: 'Upload your repo and a two-minute demo video. Online.' },
  { eyebrow: 'phase 3 · 7 feb, 9:30 am', title: 'Finals', body: 'Shortlisted teams present to judges. On campus.' },
  { eyebrow: 'phase 4 · 7 feb, 4:00 pm', title: 'Results and awards', body: 'Winners announced on stage. On campus.' },
];
Object.assign(window, { Home });
