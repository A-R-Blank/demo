import Logo from '@/components/Logo'
import './Footer.scss'
import Icon from '@/components/Icon'

const Footer = () => {
    return (
        <footer className='footer'>
            <div className="footer__inner container">
                <div className="footer__column">
                    <div className='footer__logo-column'>
                        <Logo />
                        <p className='footer__column-text'>
                            Общаться проще
                        </p>
                    </div>
                    <div className='footer__column-feedback'>
                      <h3 className='footer__column-title'>Для связи</h3>
                        <a 
                         href="mailto:lad-academy@lad24.ru"
                         className='footer__column-social-text'
                         >
                         lad-academy@lad24.ru
                     </a>
                    </div>
                </div>


                <div className="footer__column">
                    <div className='footer__column-public-offer'>
                        <p className='footer__column-public-offer-text'>Публичная оферта</p>
                        <p>Политика конфиденциальности</p>
                    </div>
                    <div className="footer__contact-social">
                        <a href="/"><img src="tg.png" alt="" height={82} width={82}/></a>
                        <a href="/"><img src="vk.png" alt="" height={82} width={82}/></a>
                    </div>
                    
                </div>


                {/* <div className="footer__column">
                    <h3 className='footer__column-title'>Приложение Dialog</h3>
                    <p 
                        className='footer__column-text'
                    >
                        Онлайн-переводчик жестового языка
                    </p>
                    <div className="footer__icon-market market">
                        <a href="/"><img src="google_play.png" alt="" height={68} width={200} /></a>
                        <a href="/"><img src="app_store.png" alt="" height={59} width={200}/></a>
                    </div>
                </div> */}

            </div>
        </footer>
    )
}

export  default Footer