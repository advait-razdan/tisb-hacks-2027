/* @ds-bundle: {"format":4,"namespace":"TISBHacks2027Website_f901a2","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/content/Eyebrow.jsx"},{"name":"Tag","sourcePath":"components/content/Tag.jsx"},{"name":"Tags","sourcePath":"components/content/Tag.jsx"},{"name":"Notice","sourcePath":"components/feedback/Notice.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Nav","sourcePath":"components/navigation/Nav.jsx"},{"name":"PrizeCard","sourcePath":"components/prizes/PrizeCard.jsx"},{"name":"Stat","sourcePath":"components/stats/Stat.jsx"},{"name":"Stats","sourcePath":"components/stats/Stat.jsx"},{"name":"TimelineItem","sourcePath":"components/timeline/Timeline.jsx"},{"name":"Timeline","sourcePath":"components/timeline/Timeline.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"1c42e39bb1ec","components/content/Card.jsx":"46ad8c2f7fdc","components/content/Eyebrow.jsx":"42ca2b75a8c5","components/content/Tag.jsx":"e660ceece6a4","components/feedback/Notice.jsx":"ebbd49ef7b16","components/forms/Field.jsx":"46f20354f0b3","components/navigation/Nav.jsx":"665020d641ee","components/prizes/PrizeCard.jsx":"765957424926","components/stats/Stat.jsx":"f2ec5451c1b4","components/timeline/Timeline.jsx":"fa92d241b683","ui_kits/website/Home.jsx":"518a687c7703","ui_kits/website/Prizes.jsx":"bcd0de8fa256","ui_kits/website/Register.jsx":"8004e68c4481","ui_kits/website/Schedule.jsx":"f28fadd4bb20","ui_kits/website/Shared.jsx":"3bfb1bea0912"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TISBHacks2027Website_f901a2 = window.TISBHacks2027Website_f901a2 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
/** Twilight button. One primary per view. Labels are verb + object, sentence case. */
function Button({
  variant = 'primary',
  size,
  block = false,
  href,
  icon,
  iconEnd,
  type = 'button',
  className,
  children,
  ...rest
}) {
  const cls = cx('th-btn', 'th-btn--' + variant, size === 'sm' && 'th-btn--sm', block && 'th-btn--block', className);
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, icon, children, iconEnd);
  if (href) return /*#__PURE__*/React.createElement("a", _extends({
    className: cls,
    href: href
  }, rest), inner);
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    type: type
  }, rest), inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/content/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Lowercase mono label above headings: dates, phases, metadata. */
function Eyebrow({
  as: Tag = 'p',
  className,
  style,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: ['th-eyebrow', className].filter(Boolean).join(' '),
    style: style
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/content/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cx = (...a) => a.filter(Boolean).join(' ');
/** Non-interactive label for a track, grade category or theme keyword. */
function Tag({
  tone = 'accent',
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cx('th-tag', tone !== 'accent' && 'th-tag--' + tone, className)
  }, rest), children);
}
/** Wrapping row of tags with space-2 gaps. */
function Tags({
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cx('th-tags', className)
  }, rest), children);
}
Object.assign(__ds_scope, { Tag, Tags });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Flat surface card for one self-contained grid item. */
function Card({
  eyebrow,
  title,
  body,
  tags,
  href,
  className,
  children,
  ...rest
}) {
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    className: "th-card__title"
  }, title), body && /*#__PURE__*/React.createElement("p", {
    className: "th-card__body"
  }, body), children, tags && tags.length > 0 && /*#__PURE__*/React.createElement(__ds_scope.Tags, null, tags.map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: t,
    tone: "outline"
  }, t))));
  const cls = ['th-card', href && 'th-card--link', className].filter(Boolean).join(' ');
  if (href) return /*#__PURE__*/React.createElement("a", _extends({
    className: cls,
    href: href
  }, rest), content);
  return /*#__PURE__*/React.createElement("article", _extends({
    className: cls
  }, rest), content);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Notice.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** One-line status strip with a dot. The words carry the meaning. */
function Notice({
  tone = 'accent',
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['th-notice', tone !== 'accent' && 'th-notice--' + tone, className].filter(Boolean).join(' '),
    role: "status"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "th-notice__dot",
    "aria-hidden": "true"
  }), children);
}
Object.assign(__ds_scope, { Notice });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Notice.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Labelled input / textarea / select with optional hint or error. */
function Field({
  label,
  hint,
  error,
  as = 'input',
  options,
  className,
  children,
  ...inputProps
}) {
  const cls = ['th-field', error && 'th-field--error', className].filter(Boolean).join(' ');
  const common = {
    className: 'th-field__input',
    'aria-invalid': error ? 'true' : undefined,
    ...inputProps
  };
  let control;
  if (as === 'textarea') control = /*#__PURE__*/React.createElement("textarea", common);else if (as === 'select') control = /*#__PURE__*/React.createElement("select", common, options ? options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o)) : children);else control = /*#__PURE__*/React.createElement("input", _extends({
    type: "text"
  }, common));
  const msg = error || hint;
  return /*#__PURE__*/React.createElement("label", {
    className: cls
  }, /*#__PURE__*/React.createElement("span", {
    className: "th-field__label"
  }, label), control, msg && /*#__PURE__*/React.createElement("p", {
    className: "th-field__hint"
  }, msg));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Nav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Sticky top bar: emblem + wordmark, up to six links, one Register action. */
function Nav({
  logoSrc,
  brandHref = '#',
  links = [],
  ctaLabel = 'Register',
  ctaHref,
  onCta,
  onNavigate,
  sticky = true,
  className,
  style,
  ...rest
}) {
  const go = l => e => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(l);
    }
  };
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ['th-nav', className].filter(Boolean).join(' '),
    "aria-label": "Main",
    style: {
      ...(sticky ? {
        position: 'sticky',
        top: 0,
        zIndex: 10
      } : null),
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("a", {
    className: "th-nav__brand",
    href: brandHref,
    onClick: onNavigate ? go({
      href: brandHref,
      home: true
    }) : undefined
  }, logoSrc && /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "",
    width: "40",
    height: "40"
  }), "TISB Hacks ", /*#__PURE__*/React.createElement("span", null, "2027")), /*#__PURE__*/React.createElement("ul", {
    className: "th-nav__links"
  }, links.slice(0, 6).map(l => /*#__PURE__*/React.createElement("li", {
    key: l.label
  }, /*#__PURE__*/React.createElement("a", {
    className: "th-nav__link",
    href: l.href || '#',
    "aria-current": l.current ? 'page' : undefined,
    onClick: go(l)
  }, l.label)))), ctaLabel && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    href: ctaHref,
    onClick: onCta
  }, ctaLabel));
}
Object.assign(__ds_scope, { Nav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Nav.jsx", error: String((e && e.message) || e) }); }

// components/prizes/PrizeCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** One place in a prize table. Amount in Chakra Petch (carries ₹). */
function PrizeCard({
  place,
  suffix,
  category,
  amount,
  extra,
  first = false,
  className,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['th-prize', first && 'th-prize--first', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "th-prize__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "th-prize__place"
  }, place, suffix && /*#__PURE__*/React.createElement("sup", null, suffix)), category && /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    tone: first ? 'deep' : 'outline'
  }, category)), /*#__PURE__*/React.createElement("span", {
    className: "th-prize__amount"
  }, amount), extra && /*#__PURE__*/React.createElement("p", {
    className: "th-prize__extra"
  }, extra));
}
Object.assign(__ds_scope, { PrizeCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/prizes/PrizeCard.jsx", error: String((e && e.message) || e) }); }

// components/stats/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** One headline number with a short label. */
function Stat({
  value,
  label,
  className,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['th-stat', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "th-stat__value"
  }, value), /*#__PURE__*/React.createElement("span", {
    className: "th-stat__label"
  }, label));
}
/** Row of 2–4 stats with hairline dividers; reflows on narrow screens. */
function Stats({
  items,
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['th-stats', className].filter(Boolean).join(' ')
  }, rest), items ? items.map((s, i) => /*#__PURE__*/React.createElement(Stat, {
    key: i,
    value: s.value,
    label: s.label
  })) : children);
}
Object.assign(__ds_scope, { Stat, Stats });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/stats/Stat.jsx", error: String((e && e.message) || e) }); }

// components/timeline/Timeline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** One phase. state: done | current | upcoming */
function TimelineItem({
  state = 'upcoming',
  eyebrow,
  title,
  body,
  children
}) {
  const cls = ['th-timeline__item', state !== 'upcoming' && 'th-timeline__item--' + state].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("li", {
    className: cls,
    "aria-current": state === 'current' ? 'step' : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "th-timeline__dot",
    "aria-hidden": "true"
  }), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), title && /*#__PURE__*/React.createElement("h3", {
    className: "th-timeline__title"
  }, title), body && /*#__PURE__*/React.createElement("p", {
    className: "th-timeline__body"
  }, body), children);
}
/** Ordered phases on a dot rail. Only one current item. */
function Timeline({
  items,
  className,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("ol", _extends({
    className: ['th-timeline', className].filter(Boolean).join(' ')
  }, rest), items ? items.map((it, i) => /*#__PURE__*/React.createElement(TimelineItem, _extends({
    key: i
  }, it))) : children);
}
Object.assign(__ds_scope, { TimelineItem, Timeline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/timeline/Timeline.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Home({
  go
}) {
  const themes = [{
    eyebrow: 'theme 01',
    title: 'Learning and education',
    body: 'Tools that help students learn, revise or teach each other.',
    tags: ['edtech', 'access']
  }, {
    eyebrow: 'theme 02',
    title: 'Health and wellbeing',
    body: 'Ideas that make it easier to stay well at school and at home.',
    tags: ['health', 'community']
  }, {
    eyebrow: 'theme 03',
    title: 'Sustainability and climate',
    body: 'Prototype ideas that cut emissions or waste in your school or city.',
    tags: ['climate', 'energy']
  }];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...kitStyles.section,
      paddingTop: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kitStyles.container,
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)',
      gap: 'var(--space-7)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(DS.Eyebrow, null, "1\u20137 feb 2027 \xB7 online and on campus"), /*#__PURE__*/React.createElement("h1", {
    className: "display-xl",
    style: {
      margin: 0
    }
  }, "Build the future."), /*#__PURE__*/React.createElement("p", {
    className: "body-lg",
    style: {
      ...kitStyles.muted,
      maxWidth: '60ch'
    }
  }, "The inter-school hackathon at The International School Bangalore. Bring your team. We'll bring the stage."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    onClick: () => go('register')
  }, "Register your team"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: () => go('prizes')
  }, "View prizes"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: LOGO,
    alt: "TISB Hackathon 2027",
    width: "320",
    height: "320",
    style: {
      maxWidth: '100%',
      height: 'auto'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...kitStyles.container,
      marginTop: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement(DS.Stats, {
    items: [{
      value: '₹3,00,000+',
      label: 'Prize pool'
    }, {
      value: '7 days',
      label: 'Online sprint'
    }, {
      value: '2',
      label: 'Grade categories'
    }, {
      value: '3',
      label: 'Themes'
    }]
  }))), /*#__PURE__*/React.createElement("section", {
    style: kitStyles.section
  }, /*#__PURE__*/React.createElement("div", {
    style: kitStyles.container
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "themes",
    title: "Themes",
    intro: "Pick one. Every theme is open to juniors and seniors."
  }), /*#__PURE__*/React.createElement("div", {
    style: kitStyles.grid3
  }, themes.map(t => /*#__PURE__*/React.createElement(DS.Card, _extends({
    key: t.title
  }, t)))))), /*#__PURE__*/React.createElement("section", {
    style: kitStyles.section
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kitStyles.container,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "how it works",
    title: "Timeline",
    intro: "A week online, then a day on stage."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(DS.Timeline, {
    items: window.PHASES.slice(0, 3)
  }), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    iconEnd: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right"
    }),
    onClick: () => go('timeline')
  }, "See the full timeline")))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--space-9) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: kitStyles.container
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface)',
      border: '1px solid var(--line)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-7)',
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-5)',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(DS.Eyebrow, null, "registrations close 31 jan"), /*#__PURE__*/React.createElement("h2", {
    className: "display-lg",
    style: {
      margin: 0
    }
  }, "Bring your team."), /*#__PURE__*/React.createElement("p", {
    className: "body",
    style: kitStyles.muted
  }, "Teams of two to four, from any school. It's free to enter.")), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: () => go('register')
  }, "Register your team")))));
}
window.PHASES = [{
  state: 'done',
  eyebrow: 'phase 0 · until 31 jan',
  title: 'Registration',
  body: 'Register your team of two to four. Online.'
}, {
  state: 'current',
  eyebrow: 'phase 1 · 1–5 feb',
  title: 'Build and preparation',
  body: 'Teams pick a theme, scope their idea and start building. Online.'
}, {
  eyebrow: 'phase 2 · 6 feb, 11:59 pm',
  title: 'Submission deadline',
  body: 'Upload your repo and a two-minute demo video. Online.'
}, {
  eyebrow: 'phase 3 · 7 feb, 9:30 am',
  title: 'Finals',
  body: 'Shortlisted teams present to judges. On campus.'
}, {
  eyebrow: 'phase 4 · 7 feb, 4:00 pm',
  title: 'Results and awards',
  body: 'Winners announced on stage. On campus.'
}];
Object.assign(window, {
  Home
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Prizes.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function PrizeTable({
  category,
  rows
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "heading-2",
    style: {
      margin: 0
    }
  }, category), /*#__PURE__*/React.createElement("div", {
    style: kitStyles.grid3
  }, rows.map((r, i) => /*#__PURE__*/React.createElement(DS.PrizeCard, _extends({
    key: i,
    first: i === 0,
    category: r.cat
  }, r)))));
}
function Prizes({
  go
}) {
  const [cat, setCat] = React.useState('Seniors');
  const data = {
    Seniors: [{
      place: '1',
      suffix: 'st',
      cat: 'Senior',
      amount: '₹25,000',
      extra: 'Plus a certificate and a live demo slot.'
    }, {
      place: '2',
      suffix: 'nd',
      cat: 'Senior',
      amount: '₹12,000',
      extra: 'Plus ₹4,000 in Emergent credits.'
    }, {
      place: '3',
      suffix: 'rd',
      cat: 'Senior',
      amount: '₹8,000',
      extra: 'Plus a certificate.'
    }],
    Juniors: [{
      place: '1',
      suffix: 'st',
      cat: 'Junior',
      amount: '₹15,000',
      extra: 'Plus a certificate and a live demo slot.'
    }, {
      place: '2',
      suffix: 'nd',
      cat: 'Junior',
      amount: '₹8,000',
      extra: 'Plus ₹4,000 in Emergent credits.'
    }, {
      place: '3',
      suffix: 'rd',
      cat: 'Junior',
      amount: '₹5,000',
      extra: 'Plus a certificate.'
    }]
  };
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: kitStyles.section
  }, /*#__PURE__*/React.createElement("div", {
    style: kitStyles.container
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "prizes",
    title: "Prizes",
    intro: "Cash for the top three teams in each category, plus credits and certificates."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      marginBottom: 'var(--space-6)'
    }
  }, ['Seniors', 'Juniors'].map(c => /*#__PURE__*/React.createElement(DS.Button, {
    key: c,
    size: "sm",
    variant: c === cat ? 'secondary' : 'ghost',
    onClick: () => setCat(c),
    "aria-pressed": c === cat
  }, c === 'Seniors' ? 'Seniors (grades 9–12)' : 'Juniors (grades 6–8)'))), /*#__PURE__*/React.createElement(PrizeTable, {
    category: cat === 'Seniors' ? 'Seniors (grades 9–12)' : 'Juniors (grades 6–8)',
    rows: data[cat]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-7)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    className: "heading-3",
    style: {
      margin: 0
    }
  }, "Where \u20B93,00,000+ comes from"), /*#__PURE__*/React.createElement("p", {
    className: "body",
    style: kitStyles.muted
  }, "Cash prizes add up to \u20B973,000. The rest is sponsor credits, software licences and in-kind rewards, listed on each sponsor's card.")))));
}
Object.assign(window, {
  Prizes
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Prizes.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Register.jsx
try { (() => {
function Register({
  go
}) {
  const [form, setForm] = React.useState({
    team: '',
    email: '',
    category: 'Seniors (grades 9–12)',
    school: '',
    idea: ''
  });
  const [errors, setErrors] = React.useState({});
  const [done, setDone] = React.useState(false);
  const set = k => e => setForm({
    ...form,
    [k]: e.target.value
  });
  const submit = e => {
    e.preventDefault();
    const er = {};
    if (!form.team.trim()) er.team = 'Enter a team name. You can change it later.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a full email address, like name@tisb.org.';
    if (!form.school.trim()) er.school = 'Enter the name of your school.';
    setErrors(er);
    if (!Object.keys(er).length) setDone(true);
  };
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: 'var(--space-8) 0 var(--space-9)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kitStyles.container,
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "registration \xB7 closes 31 jan",
    title: "Register your team",
    intro: "Teams of two to four. One person registers for the whole team."
  }), done ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(DS.Notice, {
    tone: "success"
  }, "Registration received. We've emailed ", form.email, " with next steps."), /*#__PURE__*/React.createElement(DS.Card, {
    eyebrow: "what happens next",
    title: form.team,
    body: 'Phase 1 starts on 1 Feb. You\'ll get the theme briefs and Discord invite by 31 Jan.'
  }, /*#__PURE__*/React.createElement(DS.Tags, null, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "sky"
  }, form.category.split(' (')[0]), /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "outline"
  }, form.school))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    onClick: () => go('timeline')
  }, "See the timeline"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    onClick: () => {
      setDone(false);
      setForm({
        ...form,
        team: '',
        email: ''
      });
    }
  }, "Register another team"))) : /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    noValidate: true,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(DS.Field, {
    label: "Team name",
    placeholder: "Null Pointers",
    value: form.team,
    onChange: set('team'),
    error: errors.team,
    hint: "Shown on the leaderboard and your certificates."
  }), /*#__PURE__*/React.createElement(DS.Field, {
    label: "Email",
    type: "email",
    placeholder: "name@tisb.org",
    value: form.email,
    onChange: set('email'),
    error: errors.email,
    hint: "We'll send updates here."
  }), /*#__PURE__*/React.createElement(DS.Field, {
    label: "Category",
    as: "select",
    value: form.category,
    onChange: set('category'),
    options: ['Seniors (grades 9–12)', 'Juniors (grades 6–8)'],
    hint: "Your team's category is set by its oldest member."
  }), /*#__PURE__*/React.createElement(DS.Field, {
    label: "School",
    placeholder: "The International School Bangalore",
    value: form.school,
    onChange: set('school'),
    error: errors.school
  }), /*#__PURE__*/React.createElement(DS.Field, {
    label: "Idea in a sentence",
    as: "textarea",
    placeholder: "An app that maps every waste bin on campus",
    value: form.idea,
    onChange: set('idea'),
    hint: "Optional. You can change your idea until 5 Feb."
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(DS.Button, {
    type: "submit",
    block: true
  }, "Register your team"))))));
}
Object.assign(window, {
  Register
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Register.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Schedule.jsx
try { (() => {
function Schedule({
  go
}) {
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: kitStyles.section
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kitStyles.container,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "1\u20137 feb 2027",
    title: "Timeline",
    intro: "Five phases. Everything before the finals happens online."
  }), /*#__PURE__*/React.createElement(DS.Card, {
    eyebrow: "add it to your calendar",
    title: "Finals on campus",
    body: "7 Feb 2027, 9:30 am. The International School Bangalore."
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(DS.Button, {
    size: "sm",
    variant: "secondary",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "calendar"
    })
  }, "Add to calendar")))), /*#__PURE__*/React.createElement(DS.Timeline, {
    items: window.PHASES
  }))));
}
Object.assign(window, {
  Schedule
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Schedule.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shared.jsx
try { (() => {
const DS = window.TISBHacks2027Website_f901a2;
const LOGO = '../../assets/logos/tisb-hackathon-2027-transparent.svg';
const kitStyles = {
  container: {
    maxWidth: 'var(--container-max)',
    margin: '0 auto',
    padding: '0 var(--space-5)'
  },
  section: {
    padding: 'var(--space-9) 0',
    borderBottom: '1px solid var(--line)'
  },
  head: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-3)',
    marginBottom: 'var(--space-6)'
  },
  grid3: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 'var(--space-5)'
  },
  muted: {
    color: 'var(--ink-muted)',
    margin: 0,
    maxWidth: 'var(--measure)'
  }
};
function Icon({
  name,
  size = 18
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = '<i data-lucide="' + name + '"></i>';
    lucide.createIcons({
      attrs: {
        'stroke-width': 1.5,
        width: size,
        height: size
      },
      root: ref.current
    });
  }, [name, size]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: 'inline-flex',
      width: size,
      height: size
    },
    "aria-hidden": "true"
  });
}
function SectionHead({
  eyebrow,
  title,
  intro
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: kitStyles.head
  }, eyebrow && /*#__PURE__*/React.createElement(DS.Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "heading-1",
    style: {
      margin: 0
    }
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    className: "body-lg",
    style: kitStyles.muted
  }, intro));
}
function Footer({
  go
}) {
  const links = ['Rules', 'AI policy', 'Sponsors', 'FAQ', 'Contact'];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: 'var(--space-7) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kitStyles.container,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-5)',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "th-nav__brand"
  }, "TISB Hacks ", /*#__PURE__*/React.createElement("span", null, "2027")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      flexWrap: 'wrap'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    className: "body-sm",
    style: {
      color: 'var(--ink-muted)',
      textDecoration: 'none'
    },
    onClick: e => e.preventDefault()
  }, l))), /*#__PURE__*/React.createElement("p", {
    className: "body-sm",
    style: {
      margin: 0,
      color: 'var(--ink-muted)',
      width: '100%'
    }
  }, "Organised by students at The International School Bangalore.")));
}
Object.assign(window, {
  DS,
  LOGO,
  kitStyles,
  Icon,
  SectionHead,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shared.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Tags = __ds_scope.Tags;

__ds_ns.Notice = __ds_scope.Notice;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Nav = __ds_scope.Nav;

__ds_ns.PrizeCard = __ds_scope.PrizeCard;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Stats = __ds_scope.Stats;

__ds_ns.TimelineItem = __ds_scope.TimelineItem;

__ds_ns.Timeline = __ds_scope.Timeline;

})();
