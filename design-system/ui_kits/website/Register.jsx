function Register({ go }) {
  const [form, setForm] = React.useState({ team: '', email: '', category: 'Seniors (grades 9–12)', school: '', idea: '' });
  const [errors, setErrors] = React.useState({});
  const [done, setDone] = React.useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.team.trim()) er.team = 'Enter a team name. You can change it later.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a full email address, like name@tisb.org.';
    if (!form.school.trim()) er.school = 'Enter the name of your school.';
    setErrors(er);
    if (!Object.keys(er).length) setDone(true);
  };
  return <main>
    <section style={{ padding: 'var(--space-8) 0 var(--space-9)' }}>
      <div style={{ ...kitStyles.container, maxWidth: 640 }}>
        <SectionHead eyebrow="registration · closes 31 jan" title="Register your team" intro="Teams of two to four. One person registers for the whole team." />
        {done ? <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <DS.Notice tone="success">Registration received. We've emailed {form.email} with next steps.</DS.Notice>
          <DS.Card eyebrow="what happens next" title={form.team} body={'Phase 1 starts on 1 Feb. You\'ll get the theme briefs and Discord invite by 31 Jan.'}>
            <DS.Tags><DS.Tag tone="sky">{form.category.split(' (')[0]}</DS.Tag><DS.Tag tone="outline">{form.school}</DS.Tag></DS.Tags>
          </DS.Card>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}><DS.Button onClick={() => go('timeline')}>See the timeline</DS.Button><DS.Button variant="ghost" onClick={() => { setDone(false); setForm({ ...form, team: '', email: '' }); }}>Register another team</DS.Button></div>
        </div> :
        <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <DS.Field label="Team name" placeholder="Null Pointers" value={form.team} onChange={set('team')} error={errors.team} hint="Shown on the leaderboard and your certificates." />
          <DS.Field label="Email" type="email" placeholder="name@tisb.org" value={form.email} onChange={set('email')} error={errors.email} hint="We'll send updates here." />
          <DS.Field label="Category" as="select" value={form.category} onChange={set('category')} options={['Seniors (grades 9–12)', 'Juniors (grades 6–8)']} hint="Your team's category is set by its oldest member." />
          <DS.Field label="School" placeholder="The International School Bangalore" value={form.school} onChange={set('school')} error={errors.school} />
          <DS.Field label="Idea in a sentence" as="textarea" placeholder="An app that maps every waste bin on campus" value={form.idea} onChange={set('idea')} hint="Optional. You can change your idea until 5 Feb." />
          <div><DS.Button type="submit" block>Register your team</DS.Button></div>
        </form>}
      </div>
    </section>
  </main>;
}
Object.assign(window, { Register });
