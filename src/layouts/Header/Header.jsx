import classNames from 'classnames'
import Logo from '@/components/Logo'
import './Header.scss'
import BurgerButton from '@/components/BurgerButton'

const Header = (props) => {
    const {
        url,
    } = props
    const menuItem = [
        {
            label: 'Что мы предлагаем?',
            href: '#product-offer',
        },
        // {
        //     label: 'Как это работает?',
        //     href:'/',
        // },
        // {
        //     label: 'Попробовать прототип',
        //     href:'/',
        // },
        {
            label: 'Контакты',
            href: '#contact',
        },
    ]

    return (
        <header className='header' data-js-overlay-menu=''>
            <div className="header__inner container">
                <Logo
                    loading='eager'
                    className='header__logo'
                />

                <dialog className="header__overlay-menu-dialog" data-js-overlay-menu-dialog=''>
                    <nav className="header__menu">
                        <ul className="header__menu-list">
                            {menuItem.map(({ label, href }, index) => (
                                <li className="header__menu-item" key={index}>
                                    <a
                                        href={href}
                                        className={classNames('header__menu-link', {
                                            // 'is-active': href === url
                                        })}
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </dialog>
                <BurgerButton
                    className='header__burger-button visible-mobile'
                    extraAttrs={{
                        'data-js-overlay-menu-burger-button': '',
                    }}
                />
            </div>
        </header>
    )

}

export default Header