import Section from '@/layouts/Section';
import './Solutions.scss';
import Card from '@/components/Card';

const Solutions = () => {
  const cardData = [
    {
      id: 1,
      title: <>Чтение по губам + устная речь</>,
      text:
        'Не всегда надежный способ для глухих и слабослышащих, так как требует идеальных условий: хорошего освещения, четкой артикуляции говорящего, знания контекста разговора и так далее',
      link: { href: '/', label: 'Узнать больше' },
    },
    {
      id: 2,
      title: 'Письменное общение',
      text:
        'Не все слышащие готовы идти навстречу, например общаться письменно. Особенно в ситуациях, где важна оперативность, например в поликлинике или на работе',
      link: { href: '/', label: 'Узнать больше' },
    },
    {
      id: 3,
      title: 'Услуги переводчика',
      text: 'В России профессиональных переводчиков жестового языка очень мало — около 1000 на всю страну',
      link: { href: '/', label: 'Узнать больше' },
    },
  ];

  const sectionTitle = <h3 className='solutions__title'>Какие способы есть еще?</h3>;

  return (
    <Section
      className="solutions"
      ariaLabel="Какие способы есть еще?"
      title={sectionTitle}
      hasContainer={false}
    >
      <div className="solutions__cards">
        {cardData.map((item) => (
          <Card
            key={item.id}
            className="solutions__card"
            title={item.title}
            text={item.text}
            link={item.link}
            variant="link"
            isBordered={true}
          />
        ))}
      </div>
    </Section>
  );
};

export default Solutions;