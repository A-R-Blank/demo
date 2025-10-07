import Section from '@/layouts/Section';
import Card from '@/components/Card';
import './TargetAudience.scss'; 

const TargetAudience = () => {
  const cardData = [
    {
      id: 1,
      title: (
        <>
          Для глухих и слабослышащих
        </>
      ),
      text: 'Общайтесь с теми, кто не знает жестового языка, без необходимости искать переводчика',
    },
    {
      id: 2,
      title: 'Для бизнеса',
      text: 'Сделайте свои услуги доступными для всех',
    },
    {
      id: 3,
      title: 'Для слышащих',
      text: 'Упростите общение с глухими людьми, даже если Вы не знаете жестового языка',
    },
  ];

  return (
    <Section
      className="target-audience" 
      ariaLabel="Для кого?" 
      title={<>Для кого?</>} 
      layout="default" 
      hasContainer = {false}
    >
      <div className="target-audience__cards">
        {cardData.map((item) => (
          <Card
            key={item.id}
            className="target-audience__card" 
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

export default TargetAudience;