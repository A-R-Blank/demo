// src/sections/TargetAudience/TargetAudience.jsx
import Section from '@/layouts/Section';
import Card from '@/components/Card';
import './TargetAudience.scss'; // Создай этот файл для специфичных стилей

const TargetAudience = () => {
  const cardData = [
    {
      id: 1,
      title: (
        <>
          Для глухих и <br /> слабослышащих
        </>
      ),
      text: 'Общайтесь с теми, кто не знает жестового языка, без необходимости искать переводчика.',
    },
    {
      id: 2,
      title: 'Для слышащих',
      text: 'Упростите общение с глухими людьми, даже если Вы не знаете жестового языка.',
    },
    {
      id: 3,
      title: 'Для бизнеса',
      text: 'Сделайте свои услуги доступными для всех.',
    },
  ];

  return (
    <Section
      className="target-audience" // Класс для стилизации секции
      ariaLabel="Для кого?" // ARIA-метка
      title={<>Для кого?</>} // Заголовок
      layout="default" // Или 'cardGrid' если реализован в Section
    >
      {/* Контейнер для карточек */}
      <div className="target-audience__cards">
        {cardData.map((item) => (
          <Card
            key={item.id}
            className="target-audience__card" // Специфичный класс для карточек в этой секции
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

export default TargetAudience;