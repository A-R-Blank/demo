// src/sections/Benefits/Benefits.jsx
import Section from '@/layouts/Section';
import Card from '@/components/Card';
import './Benefits.scss'; // Создай этот файл для специфичных стилей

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
      text: 'Услуги профессионального переводчика жестового языка могут быть дорогими и недоступными. Dialog — это бесплатное решение для всех, у кого есть смартфон.',
    },
    {
      id: 3,
      title: (
        <>
          Точность<br /> распознавания
        </>
      ),
      text: 'Приложение создано на основе искусственного интеллекта, который постоянно обучается на больших объемах данных, включая разнообразные жесты и их вариации.',
    },
  ];

  const sectionTitle = (
    <>Преимущества</>
  );

  const sectionDescription = (
    <div className="benefits__subtitle">
      Почему стоит выбрать Dialog?
    </div>
  );

  return (
    <Section
      className="benefits" // Класс для стилизации секции
      ariaLabel="Преимущества" // ARIA-метка
      title={sectionTitle} // Заголовок
      description={sectionDescription} // Описание
      layout="twoColumns" // Используем layout для двух колонок (заголовок/описание)
    >
      {/* Контейнер для карточек */}
      <div className="benefits__cards">
        {cardData.map((item) => (
          <Card
            key={item.id}
            className="benefits__card" // Специфичный класс для карточек в этой секции
            title={item.title}
            text={item.text}
            variant="default" // Используем вариант без ссылки
            isBordered={true}
          />
        ))}
      </div>
    </Section>
  );
};

export default Benefits;