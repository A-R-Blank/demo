// sections/Problem.jsx
import Section from '@/layouts/Section';
import './Problem.scss';

const Problem = () => {
    // 1. title как обычный JSX
    const sectionTitle = <>Почему общаться непросто?</>;

    // 2. description как обычный JSX, span добавлен вручную
    const sectionDescription = (
        <>Главная причина — <span className="problem__highlight">разные способы<br /> восприятия информации</span></> // Добавил <br /> из исходного HTML
    );

    return (
        <Section
            // 3. Передача готового JSX
            title={sectionTitle}
            description={sectionDescription}
            // 5. Использование layout (если поддерживается)
            layout="twoColumns"
            // 6. Можно указать тег заголовка, если нужно
            // titleTag="h2" // <-- Добавить при необходимости
            // 7. className для корневого элемента секции (для стилей .problem-section)
            className="problem"
        >
            {/* 8. Содержимое children - без изменений, хорошо структурировано */}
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