// import Section from '@/layouts/Section'
import './Fifth.scss'

const Fifth = () => {

    return (
        <section className='third container'>
            <h3 className="third__title">Для кого?</h3>

            <div className="third__card card">
                <div className="card__item">
                    <h5 className="card__item-title">
                        Для глухих и <br /> слабослышащих
                    </h5>
                    <div className="card__item-text">
                        Общайтесь с теми, кто не знает жестового языка, без необходимости искать переводчика.
                    </div>
                </div>
                <div className="card__item">
                    <h5 className="card__item-title">
                        Для слышащих
                    </h5>
                    <div className="card__item-text">
                        Упростите общение с глухими людьми, даже если Вы не знаете жестового языка.
                    </div>
                </div>
                <div className="card__item">
                    <h5 className="card__item-title">
                        Для бизнеса
                    </h5>
                    <div className="card__item-text">
                        Сделайте свои услуги доступными для всех.
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Fifth