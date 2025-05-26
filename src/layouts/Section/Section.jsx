import classNames from 'classnames'
import './Section.scss'

const Section = (props) => {
    const {
        className,
        title,
        titleId,
        description,
        children,
    } = props

    return (
        <section 
            className={classNames(className, 'second container')}
            aria-label={titleId}
        >
            <div className="second__body">
                {children}
            </div>
        </section>
    )
}

export default Section