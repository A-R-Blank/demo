// src/sections/UseCases/UseCases.jsx
import Section from '@/layouts/Section';
import Card from '@/components/Card';
import './UseCases.scss'; // Создай этот файл для специфичных стилей

const UseCases = () => {
  const cardData = [
    {
      id: 1,
      title: 'В поликлинике',
      text: 'На приёме у врача',
    },
    {
      id: 2,
      title: 'На работе',
      text: 'С коллегами или клиентами',
    },
    {
      id: 3,
      title: 'В учёбе',
      text: 'На уроках и лекциях, в общении с преподавателями',
    },
  ];

  const sectionTitle = (
    <>Где использовать?</>
  );

  const sectionDescription = (
    <div className="use-cases__subtitle">
      Dialog помогает в самых разных ситуациях
    </div>
  );

  return (
    <Section
      className="use-cases" // Класс для стилизации секции
      ariaLabel="Где использовать?" // ARIA-метка
      title={sectionTitle} // Заголовок
      description={sectionDescription} // Описание
      layout="twoColumns" // Используем layout для двух колонок (заголовок/описание)
    >
      {/* Контейнер для карточек */}
      <div className="use-cases__cards">
        {cardData.map((item) => (
          <Card
            key={item.id}
            className="use-cases__card" // Специфичный класс для карточек в этой секции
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

export default UseCases;