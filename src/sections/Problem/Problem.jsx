import Section from '@/layouts/Section';
import './Problem.scss';

const Problem = () => {
  const sectionTitle = (
    <h3 className='problem__title'>
      Почему{' '}
      <span className='problem__highlight'>общаться</span>{' '}
      непросто?
    </h3>
  );

  return (
    <Section
      title={sectionTitle}
      layout="twoColumns"
      className="problem"
      hasContainer={false}
    >
      <div className='problem__columns'>
        <div className='problem__left-column'>
          <div className="problem__cards">
            <div className="problem__card">
              <img src="../../../public/star.svg" alt="Изображение" />
              <p>
                Если слышащие спокойно могут полагаться на слух почти в любой ситуации, глухие могут компенсировать недостаток слуха, опираясь на зрительное восприятие.
              </p>
            </div>
            <div className="problem__card">
              <img src="../../../public/star.svg" alt="Изображение" />
              <p>
                Самый яркий пример — жестовый язык. Для глухих — это не просто естественный и удобный способ общения, но и целый мир уникальной культуры, эмоций и самовыражения.
              </p>
            </div>
            <div className="problem__card">
              <img src="../../../public/star.svg" alt="Изображение" />
              <p>
                Сегодня жестовый язык остается средством общения глухих между собой, ведь слышащим нет необходимости учить его.
              </p>
            </div>
          </div>
        </div>

        <div className='problem__right-column'>
          <div className="problem__image" />
        </div>
      </div>
    </Section>
  );
};

export default Problem;