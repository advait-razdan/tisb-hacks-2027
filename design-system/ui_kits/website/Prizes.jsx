function PrizeTable({ category, rows }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
    <h3 className="heading-2" style={{ margin: 0 }}>{category}</h3>
    <div style={kitStyles.grid3}>{rows.map((r, i) => <DS.PrizeCard key={i} first={i === 0} category={r.cat} {...r} />)}</div>
  </div>;
}
function Prizes({ go }) {
  const [cat, setCat] = React.useState('Seniors');
  const data = {
    Seniors: [{ place: '1', suffix: 'st', cat: 'Senior', amount: '₹25,000', extra: 'Plus a certificate and a live demo slot.' }, { place: '2', suffix: 'nd', cat: 'Senior', amount: '₹12,000', extra: 'Plus ₹4,000 in Emergent credits.' }, { place: '3', suffix: 'rd', cat: 'Senior', amount: '₹8,000', extra: 'Plus a certificate.' }],
    Juniors: [{ place: '1', suffix: 'st', cat: 'Junior', amount: '₹15,000', extra: 'Plus a certificate and a live demo slot.' }, { place: '2', suffix: 'nd', cat: 'Junior', amount: '₹8,000', extra: 'Plus ₹4,000 in Emergent credits.' }, { place: '3', suffix: 'rd', cat: 'Junior', amount: '₹5,000', extra: 'Plus a certificate.' }],
  };
  return <main>
    <section style={kitStyles.section}>
      <div style={kitStyles.container}>
        <SectionHead eyebrow="prizes" title="Prizes" intro="Cash for the top three teams in each category, plus credits and certificates." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
          {['Seniors', 'Juniors'].map((c) => <DS.Button key={c} size="sm" variant={c === cat ? 'secondary' : 'ghost'} onClick={() => setCat(c)} aria-pressed={c === cat}>{c === 'Seniors' ? 'Seniors (grades 9–12)' : 'Juniors (grades 6–8)'}</DS.Button>)}
        </div>
        <PrizeTable category={cat === 'Seniors' ? 'Seniors (grades 9–12)' : 'Juniors (grades 6–8)'} rows={data[cat]} />
        <div style={{ marginTop: 'var(--space-7)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          <h3 className="heading-3" style={{ margin: 0 }}>Where ₹3,00,000+ comes from</h3>
          <p className="body" style={kitStyles.muted}>Cash prizes add up to ₹73,000. The rest is sponsor credits, software licences and in-kind rewards, listed on each sponsor's card.</p>
        </div>
      </div>
    </section>
  </main>;
}
Object.assign(window, { Prizes });
