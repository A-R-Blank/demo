import Section from '@/layouts/Section';
import './Problem.scss';

const Problem = () => {
    const sectionTitle = <>Почему общаться непросто?</>;

    const sectionDescription = (
        <>Главная причина — <span className="problem__highlight">разные способы<br /> восприятия информации</span></> // Добавил <br /> из исходного HTML
    );

    return (
        <Section
            title={sectionTitle}
            description={sectionDescription}
            layout="twoColumns"
            // titleTag="h2"
            className="problem"
        >
            <div className="problem__content">
                <div className="problem__text">
                    <p>Если слышащие спокойно могут полагаться на слух почти в любой ситуации, глухие могут компенсировать недостаток слуха, опираясь на зрительное восприятие. </p>
                    <p>Самый яркий пример — жестовый язык. Для глухих — это не просто естественный и удобный способ общения, но и целый мир уникальной культуры, эмоций и самовыражения.</p>
                    <p>Сегодня <span className="problem__highlight">жестовый язык остаётся средством общения глухих между собой</span>, ведь слышащим нет необходимости учить его.</p>
                </div>
                <div className="problem__image" />
            </div>
        </Section>
    );
};

export default Problem;