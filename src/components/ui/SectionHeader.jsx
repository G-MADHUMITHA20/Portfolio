import './SectionHeader.css';

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  className = '',
}) {
  return (
    <header className={`ui-section-header ${className}`.trim()}>
      <div>
        {(index || eyebrow) && (
          <div className="ui-section-header__meta">
            {index ? (
              <span className="ui-section-header__index">{index}</span>
            ) : null}
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          </div>
        )}
        <h2 className="ui-section-header__title">{title}</h2>
      </div>
      {description ? (
        <p className="ui-section-header__description">{description}</p>
      ) : null}
    </header>
  );
}

