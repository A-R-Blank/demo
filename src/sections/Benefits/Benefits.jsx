import Section from '@/layouts/Section';
import Card from '@/components/Card';
import './Benefits.scss';

const Benefits = () => {
  const cardData = [
    {
      id: 1,
      title: 'Быстро и проcто',
      text: 'Перевод в режиме реального времени. Текст с переводом сразу выводится на экран.',
    },
    {
      id: 2,
      title: 'Бесплатно',
      text: 'Услуги профессионального переводчика жестового языка могут быть дорогими и недоступными. Dialog — это бесплатное решение доступное на всех устройствах — от смартфонов до компьютеров',
    },
    {
      id: 3,
      title: (
        <>
          Точность распознавания
        </>
      ),
      text: 'Решение создано на основе искусственного интеллекта, который постоянно обучается на больших объемах данных, включая разнообразные жесты и их вариации',
    },
  ];

  const sectionTitle = (
    <>Преимущества</>
  );


  return (
    <Section
      className="benefits"
      ariaLabel="Преимущества"
      title={sectionTitle}
      layout="twoColumns" // layout для двух колонок (заголовок/описание)
      hasContainer = {false}
    >
      <div className="benefits__cards">
        {cardData.map((item) => (
          <Card
            key={item.id}
            className="benefits__card"
            title={item.title}
            text={item.text}
            variant="default" // вариант без ссылки
            isBordered={true}
          />
        ))}
      </div>
    </Section>
  );
};

export default Benefits;