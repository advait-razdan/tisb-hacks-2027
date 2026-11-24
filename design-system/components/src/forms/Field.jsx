import React from 'react';
/** Labelled input / textarea / select with optional hint or error. */
export function Field({ label, hint, error, as = 'input', options, className, children, ...inputProps }) {
  const cls = ['th-field', error && 'th-field--error', className].filter(Boolean).join(' ');
  const common = { className: 'th-field__input', 'aria-invalid': error ? 'true' : undefined, ...inputProps };
  let control;
  if (as === 'textarea') control = <textarea {...common}></textarea>;
  else if (as === 'select') control = <select {...common}>{options ? options.map((o) => <option key={o} value={o}>{o}</option>) : children}</select>;
  else control = <input type="text" {...common} />;
  const msg = error || hint;
  return (
    <label className={cls}>
      <span className="th-field__label">{label}</span>
      {control}
      {msg && <p className="th-field__hint">{msg}</p>}
    </label>
  );
}
