import Section from '@/layouts/Section'
import './Solutions.scss'
import Card from '@/components/Card';

const Solutions = () => {
    const cardData = [
        {
            id: 1,
            title: (
                <>
                    Чтение по губам +<br />устная речь
                </>
            ),
            text: 'Не всегда надежный способ для глухих и слабослышащих, так как требует идеальных условий: хорошего освещения, четкой артикуляции говорящего, знания контекста разговора и так далее.',
            link: { href: '/', label: 'Узнать больше' },
        },
        {
            id: 2,
            title: 'Письменное общение',
            text: 'Не все слышащие готовы идти навстречу, например общаться письменно. Особенно в ситуациях, где важна оперативность, например в поликлинике или на работе.',
            link: { href: '/', label: 'Узнать больше' },
        },
        {
            id: 3,
            title: 'Услуги переводчика',
            text: 'В России профессиональных переводчиков жестового языка очень мало — около 1000 на всю страну.',
            link: { href: '/', label: 'Узнать больше' },
        },
    ];


    // Определяем заголовок с JSX
    const sectionTitle = (
            <>Какие способы еще есть и в чём их <span className="solutions__title-highlight">сложность?</span></>
    );

    // Определяем описание с JSX
    const sectionDescription = (
        <div className="solutions__subtitle"> {/* Используем новый класс для стилизации секции */}
            Методы, которые так или иначе используют зрительное восприятие и работают только при условии готовности обеих сторон <span className="solutions__subtitle-highlight"> идти на компромисс</span> {/* Используем новый класс для выделения */}
        </div>
    );

    return (
        <Section
            className="solutions" 
            ariaLabel="Какие способы еще есть и в чём их сложность?" 
            title={sectionTitle} 
            description={sectionDescription}
            layout="twoColumns" // Используем layout для двух колонок (заголовок/описание)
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
                        isBordered={true} // Явно указываем наличие рамки
                    />
                ))}
            </div>
        </Section>
    )
}

export default Solutions