import BannerCard from '@/components/BannerCard';
// import Icon или img для соцсетей
import './SocialMedia.scss';


const SocialMedia = () => {
  const socialLinks = [
    {
      id: 'telegram',
      name: 'Telegram',
      url: 'https://t.me/your_channel', // заменить на реальную ссылку
      iconSrc: 'tg.png', 
      iconWidth: 110,
      iconHeight: 110,
    },
    {
      id: 'vkontakte',
      name: 'VKontakte',
      url: 'https://vk.com/your_group', // заменить на реальную ссылку
      iconSrc: 'vk.png',
      iconWidth: 110,
      iconHeight: 110,
    },
  ];

  return (
    <BannerCard
      className="social-media" 
      aria-label="Мы в соцсетях"
      title="Мы в соцсетях"
      text="Подписывайтесь, чтобы быть в курсе обновлений, участвовать в конкурсах и делиться своими историями."
      imageSrc="../src/assets/images/social_section.png" 
      imageAlt="Иллюстрация социальных сетей"
      imageClassName="social-media__image"
      backgroundColorClass="banner-card--bg-yellow" 
    >
      <div className="social-media__links">
        {socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.url}
            className="social-media__link"
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label={`Перейти в ${social.name}`} 
          >
            <img
              src={social.iconSrc}
              alt={social.name} 
              width={social.iconWidth}
              height={social.iconHeight}
              loading="lazy" 
              className="social-media__icon"
            />
          </a>
        ))}
      </div>
    </BannerCard>
  );
};

export default SocialMedia;