// src/components/UniversalCard/UniversalCard.jsx
import classNames from 'classnames';
import './Card.scss';

const Card = ({
  className,
  title,
  text,
  link,
  variant = 'default', // 'default' | 'link'
  isBordered = true,
  ...restProps
}) => {
  const cardClasses = classNames(
    'card',
    `card--${variant}`,
    {
      'card--bordered': isBordered,
    },
    className
  );

  return (
    <div className={cardClasses} {...restProps}>
      {title && <h5 className="card__title">{title}</h5>}
      {text && <div className="card__text">{text}</div>}
      {link && variant === 'link' && (
        <a href={link.href} className="card__link">
          {link.label}
        </a>
      )}
    </div>
  );
};

export default Card;