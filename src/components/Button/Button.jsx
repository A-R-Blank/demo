import classNames from 'classnames'
import './Button.scss'
import Icon from '@/components/Icon'

const Button = (props) => {
    const {
        className,
        type = 'а',
        href="/app",
        target,
        label,
        isLabelHidden = false,
        iconName,
        iconPosition='after',
    } = props

    const isLink = href !== undefined
    const Component = isLink ? 'a' : 'button'
    const linkProps = {href, target}
    const buttonProps ={type}
    const specificProps = isLink ? linkProps : buttonProps
    const title = isLabelHidden ? label : undefined
    const iconComponent = iconName && (
        <Icon
            className='button_icon'
            name={iconName}
        />
    )

    return (
        <Component
            className={classNames(className, 'button')}
            title={title}
            aria-label={title}
            {...specificProps}
        >
            {!isLabelHidden && (
                <span className='button__label'>{label}</span>
            )}
            {iconPosition === 'after' && iconComponent}
        </Component>
    )

}

export default Button