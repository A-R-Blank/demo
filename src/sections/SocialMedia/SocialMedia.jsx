// src/sections/SocialMedia/SocialMedia.jsx
import BannerCard from '@/components/BannerCard';
// import Icon или img для соцсетей, если нужно
import './SocialMedia.scss'; // Если нужны специфичные стили


const SocialMedia = () => {
  // 1. Создаем массив данных для социальных сетей для лучшей поддержки и масштабируемости
  const socialLinks = [
    {
      id: 'telegram',
      name: 'Telegram',
      url: 'https://t.me/your_channel', // Замените на реальную ссылку
      iconSrc: 'tg.png', // Используем относительный путь от public
      iconWidth: 110,
      iconHeight: 110,
    },
    {
      id: 'vkontakte',
      name: 'VKontakte',
      url: 'https://vk.com/your_group', // Замените на реальную ссылку
      iconSrc: 'vk.png', // Используем относительный путь от public
      iconWidth: 110,
      iconHeight: 110,
    },
  ];

  return (
    // 3. Убираем лишнюю обертку <section>
    // 7. Используем BannerCard как корневой элемент
    <BannerCard
      // Передаем стили и идентификацию для секции через className
      className="social-media" // Убираем 'container', если BannerCard его добавляет или стили применяются иначе
      // ARIA-атрибуты для всей карточки/секции
      aria-label="Мы в соцсетях"
      // Содержимое
      title="Мы в соцсетях"
      text="Подписывайтесь, чтобы быть в курсе обновлений, участвовать в конкурсах и делиться своими историями."
      imageSrc="../src/assets/images/social_section.png" // Убедись, что путь правильный относительно public
      imageAlt="Иллюстрация социальных сетей"
      imageClassName="social-media__image"
      backgroundColorClass="banner-card--bg-yellow" // Предполагается, что это поддерживается BannerCard
    // border-radius можно передать через className или модификатор, если BannerCard поддерживает
    >
      {/* 1. Используем данные из массива */}
      {/* 2. Делаем ссылки кликабельными */}
      {/* 6. Добавляем lazy loading */}
      <div className="social-media__links">
        {socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.url}
            className="social-media__link"
            target="_blank" // Открываем в новой вкладке
            rel="noopener noreferrer" // Безопасность
            aria-label={`Перейти в ${social.name}`} // 2. Улучшаем доступность
          >
            <img
              src={social.iconSrc}
              alt={social.name} // 2. Улучшаем доступность
              width={social.iconWidth}
              height={social.iconHeight}
              loading="lazy" // 6. Lazy loading для изображений
              className="social-media__icon"
            />
          </a>
        ))}
      </div>
    </BannerCard>
  );
};

export default SocialMedia;