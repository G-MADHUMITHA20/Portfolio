import './Button.css';

export function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  leftIcon = null,
  rightIcon = null,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'ui-button',
    `ui-button--${variant}`,
    `ui-button--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const extraProps =
    Component === 'button' && !props.type ? { type: 'button', ...props } : props;

  return (
    <Component className={classes} {...extraProps}>
      {leftIcon ? <span className="ui-button__icon">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? (
        <span className="ui-button__icon ui-button__icon--right">
          {rightIcon}
        </span>
      ) : null}
    </Component>
  );
}

