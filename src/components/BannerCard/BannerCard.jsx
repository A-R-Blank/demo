// src/components/BannerCard/BannerCard.jsx
import classNames from 'classnames';
import './BannerCard.scss';

const BannerCard = ({
	className,
	backgroundColorClass = '',
	title,
	subtitle,
	text,
	children,
	imageSrc,
	imageAlt,
	imageClassName = '',
	imagePosition = 'right' // 'left' или 'right'
  }) => {
	const cardClasses = classNames(
	  'banner-card',
	  backgroundColorClass,
	  className,
	  {
		'banner-card--image-left': imagePosition === 'left'
	  }
	);
  
	return (
	  <div className={cardClasses}>
		<div className="banner-card__grid">
		  <h3 className="banner-card__title">{title}</h3>
		  <div
			className={classNames('banner-card__image', imageClassName)}
			style={{ backgroundImage: `url(${imageSrc})` }}
			aria-label={imageAlt}
		  />
		  {subtitle && <h5 className="banner-card__subtitle">{subtitle}</h5>}
		  {text && <p className="banner-card__text">{text}</p>}
		  {children && <div className="banner-card__actions">{children}</div>}
		</div>
	  </div>
	);
  };

export default BannerCard;