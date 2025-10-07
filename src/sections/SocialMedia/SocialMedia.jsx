import './SocialMedia.scss';
import Section from '@/layouts/Section';
import socialSectionImage from '../../../public/assets/images/social_section.png';

const SocialMedia = () => {
  const socialLinks = [
    {
      id: 'telegram',
      name: 'Telegram',
      url: 'https://t.me/your_channel',
      iconSrc: 'tg.png',
      iconWidth: 110,
      iconHeight: 110,
    },
    {
      id: 'vkontakte',
      name: 'VKontakte',
      url: 'https://vk.com/your_group',
      iconSrc: 'vk.png',
      iconWidth: 110,
      iconHeight: 110,
    },
  ];
  const sectionTitle = (
    <h3 className='social-media__title'>Мы в соцсетях</h3>
  );

  const sectionDescription = (
    <p className="social-media__text">
      Подписывайтесь, чтобы быть в курсе обновлений, участвовать в конкурсах и делиться своими историями.
    </p>
  );

  return (
    <Section
      className="social-media"
      ariaLabel="Карточка Мы в соц. сетях"
      layout="twoColumns"
      id="contact"
      hasContainer = {false}
    >
      <div className="social-media__columns">
        <div className="social-media__left-column">
          {sectionTitle}
          {sectionDescription}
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
        </div>
        <div className="social-media__right-column">
          <div className="social-media__img-wrapper">
            <img className="social-media__img" src={socialSectionImage} alt="девушка с телефоном" />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default SocialMedia;