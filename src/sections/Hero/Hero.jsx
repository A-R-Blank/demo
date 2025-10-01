import Button from '@/components/Button'
import './Hero.scss'

const Hero = () => {

    return (
        <section className='hero '>
            <div className="hero__content">
                <div className="hero__wrapper">
                    <img src="orange_hand.png" alt="Hands Image" className='hero__wrapper-img' />
                </div>
                <h1 className="hero__title">
                    <span className="line line__1">
                        <span className="line__1-keyword hero__h1">Как</span>
                        <span className="line__1-arrow-right">
                            <img src="arrow_right.svg" alt="" />
                        </span>
                        <span className="line__1-explanation">Используя возможности <br />искусственного интеллекта </span>
                    </span>
                    <span className="line line__2 hero__h1">глухим и слышащим общаться</span>
                    <span className="line line__3 hero__h1">и
                        <span className='line__3-bg'> понимать друг друга?</span>
                        <div className="line__3-arrow">
                            <img src="arrow.svg" alt="" />
                        </div>
                    </span>
                </h1>
            </div>

            <div className="hero__bottom">
                <p className='hero__text'>Онлайн-переводчик жестового языка Dialog <br />
                    помогает преодолевать языковой барьер
                </p>
                <Button
                    label='Узнать больше'
                    className='button__main'
                />
            </div>
        </section>
    )
}

export default Hero
