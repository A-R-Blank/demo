import Button from '@/components/Button';
import './ProductOffer.scss'
import Section from '@/layouts/Section';
import socialSectionImage from '../../../public/assets/images/social_section.png';


const ProductOffer = () => {
  const sectionTitle = (
    <h3 className='product-offer__title'>Что мы предлагаем?</h3>
  );

  const sectionDescription = (
    <p className="product-offer__text">
      <span className="product-offer__text_bold">Онлайн-переводчик жестового языка Dialog</span> — распознаёт жесты через камеру и быстро переводит их 
      в слова, делая общение между глухими и слышащими простым и комфортным 
    </p>
  );

  return (
    <div className="img-wrapper">
    <Section
      className="product-offer"
      ariaLabel="Карточка Мы в соц. сетях"
      layout="twoColumns"
      id="product-offer"
      hasContainer = {false}
    >
      <div className="product-offer__wrapper">
          {sectionTitle}
          {sectionDescription}
          <Button
          label="Попробовать"
          className="button__main product-offer__button"
          fullWidth
        />
      </div>
    </Section>
    </div>
  );
};

export default ProductOffer;