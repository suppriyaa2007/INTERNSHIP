export function Button({
  children,
  type = 'button',
  variant = 'simple',
  className = '',
  ...props
}) {
  const variantClass =
    variant === 'black'
      ? 'btn-black'
      : variant === 'red'
        ? 'btn-red'
        : 'btn-simple';

  const classes = ['ui-button', variantClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
