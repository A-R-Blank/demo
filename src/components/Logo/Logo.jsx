import './Logo.scss'

const Logo = (props) => {
    const {
        loading = 'lazy',
    } = props

    const title = 'Главная'
    return (
        <a 
            className='logo' 
            href="/"
            title={title}
            aria-label={title}
        >
            <img 
                src="/logo.svg" 
                alt=""
                width={125}
                height={48}
                className="logo__image" 
                loading={loading}
            />
        </a>
    )
}

export default Logo