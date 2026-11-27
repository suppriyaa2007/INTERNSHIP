export function Input({ type = 'text', className = '', ...props }) {
  const classes = ['ui-input', className].filter(Boolean).join(' ');

  return <input type={type} className={classes} {...props} />;
}

export default Input;
