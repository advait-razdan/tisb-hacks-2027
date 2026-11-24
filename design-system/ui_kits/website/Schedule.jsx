function Schedule({ go }) {
  return <main>
    <section style={kitStyles.section}>
      <div style={{ ...kitStyles.container, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-7)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <SectionHead eyebrow="1–7 feb 2027" title="Timeline" intro="Five phases. Everything before the finals happens online." />
          <DS.Card eyebrow="add it to your calendar" title="Finals on campus" body="7 Feb 2027, 9:30 am. The International School Bangalore.">
            <div><DS.Button size="sm" variant="secondary" icon={<Icon name="calendar" />}>Add to calendar</DS.Button></div>
          </DS.Card>
        </div>
        <DS.Timeline items={window.PHASES} />
      </div>
    </section>
  </main>;
}
Object.assign(window, { Schedule });
