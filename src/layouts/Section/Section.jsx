import classNames from 'classnames'
import './Section.scss'

const Section = ({
    className,
    id,
    ariaLabel,
    title,
    titleTag: TitleTag = 'h3', // Сделать настраиваемым
    titleId, // ID для заголовка
    description,
    children,
    hasContainer = true, // Новый пропс для контроля .container
}) => {
    // Определяем, нужно ли использовать aria-labelledby
    const ariaLabelledBy = title && titleId ? titleId : undefined;

    const isTwoColumnsHeader = Boolean(title && description)

    return (
        <section
            id={id} // Добавлен ID
            className={classNames(
                'section', // Базовый класс
                className, // Дополнительные классы
                {
                    // Добавляем модификатор, если нужна двухколоночная сетка для заголовка/описания
                    'section--header-two-columns': isTwoColumnsHeader,
                }
            )}
            aria-labelledby={ariaLabelledBy}
            aria-label={ariaLabel}
        >
            {/* Условно оборачиваем в .container */}
            {/* Контент секции (заголовок, описание, children) будет непосредственно внутри */}
            <div className={classNames('section__inner', { 'container': hasContainer })}>
                {/* Условный рендеринг заголовка и описания */}
                {(title || description) && (
                    <div className="section__header">
                        {title && (
                            <TitleTag id={titleId} className="section__title">
                                {title}
                            </TitleTag>
                        )}
                        {description && (
                            <div className="section__description">
                                {description}
                            </div>
                        )}
                    </div>
                )}
                {/* Основное содержимое секции рендерится напрямую, без дополнительной обертки */}
                {children}
            </div>
        </section>
    );
};

export default Section;