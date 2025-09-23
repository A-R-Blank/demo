import BannerCard from '@/components/BannerCard';
import Button from '@/components/Button';
import './ProductOffer.scss'


const ProductOffer = () => {
  const subtitleLines = [
    'Онлайн-переводчик',
    'жестового языка Dialog'
  ];

  const formattedSubtitle = (
    <>
      {subtitleLines[0]}<br />{subtitleLines[1]}
    </>
  );

  return (
    <section id="product-offer" className="product-offer">
      <BannerCard
        className="product-offer container"
        aria-label="Что мы предлагаем?"
        title="Что мы предлагаем?"
        subtitle={formattedSubtitle}
        text="Dialog распознаёт жесты через камеру и быстро переводит их в слова, делая общение между глухими и слышащими простым и комфортным."
        imageSrc="../src/assets/images/product_offer.png"
        imageAlt="Иллюстрация работы приложения Dialog"
        imageClassName="product-offer__image"
        backgroundColorClass="banner-card--bg-violet"
      >
        <Button
          label="Попробовать бесплатно"
          className="button__main button__main-card"
          fullWidth
        />
      </BannerCard>
    </section>
  );
};

export default ProductOffer;