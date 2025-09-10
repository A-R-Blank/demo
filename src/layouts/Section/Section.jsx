import classNames from 'classnames'
import './Section.scss'

const Section = ({
    className,
    id,
    ariaLabel,
    title,
    titleTag: TitleTag = 'h3',
    titleId,
    description,
    children,
    hasContainer = true,
}) => {

    const ariaLabelledBy = title && titleId ? titleId : undefined;

    const isTwoColumnsHeader = Boolean(title && description)

    return (
        <section
            id={id}
            className={classNames(
                'section',
                className,
                {
                    'section--header-two-columns': isTwoColumnsHeader,
                }
            )}
            aria-labelledby={ariaLabelledBy}
            aria-label={ariaLabel}
        >
            <div className={classNames('section__inner', { 'container': hasContainer })}>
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
                {children}
            </div>
        </section>
    );
};

export default Section;