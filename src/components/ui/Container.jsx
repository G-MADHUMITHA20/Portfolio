import './Container.css';

export function Container({
  as: Component = 'div',
  narrow = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'ui-container',
    narrow ? 'ui-container--narrow' : '',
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

