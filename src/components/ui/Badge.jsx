import './Badge.css';

export function Badge({
  variant = 'neutral',
  dot = false,
  className = '',
  children,
  ...props
}) {
  const classes = ['ui-badge', `ui-badge--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} {...props}>
      {dot ? <span className="ui-badge__dot" aria-hidden="true" /> : null}
      <span>{children}</span>
    </span>
  );
}

