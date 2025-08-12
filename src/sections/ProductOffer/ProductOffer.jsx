// src/sections/ProductOffer/ProductOffer.jsx
import BannerCard from '@/components/BannerCard';
import Button from '@/components/Button';
import './ProductOffer.scss'; // Если нужны специфичные стили

const ProductOffer = () => {
  // Определяем строки подзаголовка отдельно для лучшей читаемости
  // Это также может облегчить будущую локализацию
  const subtitleLines = [
    'Онлайн-переводчик',
    'жестового языка Dialog'
  ];

  return (
    // Используем BannerCard как основной компонент
    // Убираем внешнюю обертку <section>
    <BannerCard
      // Передаем основные стили и идентификацию для секции через className
      className="product-offer container" // Добавляем 'container' здесь, если BannerCard его не добавляет
      // ARIA-атрибуты для всей карточки/секции
      aria-label="Что мы предлагаем?" // Этот атрибут будет применен к корневому элементу BannerCard
      // Содержимое
      title="Что мы предлагаем?"
      // Передаем массив строк для подзаголовка
      // BannerCard должен уметь обрабатывать массив и рендерить его с <br /> или блоками
      subtitle={subtitleLines}
      id="product-offer"
      // Или, если BannerCard ожидает JSX, можно собрать его внутри:
      // subtitle={
      //   <>
      //     {subtitleLines[0]}
      //     <br />
      //     {subtitleLines[1]}
      //   </>
      // }
      text="Dialog распознаёт жесты через камеру и быстро переводит их в слова, делая общение между глухими и слышащими простым и комфортным."
      imageSrc="../src/assets/images/product_offer.png" // Убедись, что путь правильный
      // imageSrc="product_offer.png" // Убедись, что путь правильный
      imageAlt="Иллюстрация работы приложения Dialog"
      imageClassName="product-offer__image" // Специфичный класс для изображения
      backgroundColorClass="banner-card--bg-violet" // Класс фона из BannerCard
    // Предполагается, что BannerCard имеет дефолтный фон или он задается иначе
    >
      {/* Дочерние элементы (кнопка) передаются в BannerCard */}
      <Button
        label="Попробовать бесплатно"
        className="button__main button__main-card"
      />
    </BannerCard>
  );
};

export default ProductOffer;