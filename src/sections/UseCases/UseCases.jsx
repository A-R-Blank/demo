import Section from '@/layouts/Section';
import Card from '@/components/Card';
import './UseCases.scss';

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

  const sectionTitle = <>Где использовать?</>;

  return (
    <Section
      className="use-cases"
      ariaLabel="Где использовать?"
      title={sectionTitle}
      layout="twoColumns"
      hasContainer={false}
    >
      <div className="use-cases__cards">
        {cardData.map((item) => (
          <Card
            key={item.id}
            className="use-cases__card"
            title={item.title}
            text={item.text}
            variant="default"
            isBordered={true}
          />
        ))}
      </div>
    </Section>
  );
};

export default UseCases;