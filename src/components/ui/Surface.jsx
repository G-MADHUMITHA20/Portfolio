import './Surface.css';

export function Surface({
  as: Component = 'div',
  elevated = false,
  interactive = false,
  padding = 'md',
  className = '',
  children,
  ...props
}) {
  const classes = [
    'ui-surface',
    elevated ? 'ui-surface--elevated' : '',
    interactive ? 'ui-surface--interactive' : '',
    `ui-surface--pad-${padding}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}

