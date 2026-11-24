const DS = window.TISBHacks2027Website_f901a2;
const LOGO = '../../assets/logos/tisb-hackathon-2027-transparent.svg';
const kitStyles = {
  container: { maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--space-5)' },
  section: { padding: 'var(--space-9) 0', borderBottom: '1px solid var(--line)' },
  head: { display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' },
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' },
  muted: { color: 'var(--ink-muted)', margin: 0, maxWidth: 'var(--measure)' },
};
function Icon({ name, size = 18 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = '<i data-lucide="' + name + '"></i>';
    lucide.createIcons({ attrs: { 'stroke-width': 1.5, width: size, height: size }, root: ref.current });
  }, [name, size]);
  return <span ref={ref} style={{ display: 'inline-flex', width: size, height: size }} aria-hidden="true"></span>;
}
function SectionHead({ eyebrow, title, intro }) {
  return <div style={kitStyles.head}>
    {eyebrow && <DS.Eyebrow>{eyebrow}</DS.Eyebrow>}
    <h2 className="heading-1" style={{ margin: 0 }}>{title}</h2>
    {intro && <p className="body-lg" style={kitStyles.muted}>{intro}</p>}
  </div>;
}
function Footer({ go }) {
  const links = ['Rules', 'AI policy', 'Sponsors', 'FAQ', 'Contact'];
  return <footer style={{ padding: 'var(--space-7) 0' }}>
    <div style={{ ...kitStyles.container, display: 'flex', flexWrap: 'wrap', gap: 'var(--space-5)', alignItems: 'center', justifyContent: 'space-between' }}>
      <span className="th-nav__brand">TISB Hacks <span>2027</span></span>
      <div style={{ display: 'flex', gap: 'var(--space-5)', flexWrap: 'wrap' }}>
        {links.map((l) => <a key={l} href="#" className="body-sm" style={{ color: 'var(--ink-muted)', textDecoration: 'none' }} onClick={(e) => e.preventDefault()}>{l}</a>)}
      </div>
      <p className="body-sm" style={{ margin: 0, color: 'var(--ink-muted)', width: '100%' }}>Organised by students at The International School Bangalore.</p>
    </div>
  </footer>;
}
Object.assign(window, { DS, LOGO, kitStyles, Icon, SectionHead, Footer });
