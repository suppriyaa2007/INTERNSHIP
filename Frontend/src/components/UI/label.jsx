export function Label({ htmlFor, children, className = '', ...props }) {
  const classes = ['ui-label', className].filter(Boolean).join(' ');

  return (
    <label htmlFor={htmlFor} className={classes} {...props}>
      {children}
    </label>
  );
}

export default Label;
