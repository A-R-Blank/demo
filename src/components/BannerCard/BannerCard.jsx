// src/components/BannerCard/BannerCard.jsx
import classNames from 'classnames';
import './BannerCard.scss';

const BannerCard = ({
	className,
	backgroundColorClass = '', // 'banner-card--bg-violet' | 'banner-card--bg-yellow' | ''
	title,
	subtitle,
	text,
	children, // Для кнопок, иконок соцсетей и т.д.
	imageSrc,
	imageAlt,
	imageClassName = '',
	imagePosition = 'right', // 'left' | 'right'
	...restProps
  }) => {
	const isImageLeft = imagePosition === 'left';
  
	const cardClasses = classNames(
	  'banner-card',
	  backgroundColorClass, // Класс фона передается извне
	  {
		'banner-card--image-left': isImageLeft,
	  },
	  className
	);
  
	return (
	  <div className={cardClasses} {...restProps}>
		<div className="banner-card__body">
		  <div className="banner-card__content">
			{title && <h3 className="banner-card__title">{title}</h3>}
			{subtitle && <h5 className="banner-card__subtitle">{subtitle}</h5>}
			{text && <p className="banner-card__text">{text}</p>}
			{children && <div className="banner-card__actions">{children}</div>}
		  </div>
		  <div
			className={classNames('banner-card__image', imageClassName)}
			style={{ backgroundImage: `url(${imageSrc})` }}
			aria-label={imageAlt}
		  />
		</div>
	  </div>
	);
  };
  
  export default BannerCard;