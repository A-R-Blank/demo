// import Section from '@/layouts/Section'
import './Seventh.scss'

const Seventh = () => {

    return (
        <>
            <section className='seventh container'>
                <h3 className="seventh__title">Где использовать?</h3>
                <div className="seventh__subtitle">
                    Dialog помогает в самых разных ситуациях
                </div>

                <div className="seventh__card card">
                    <div className="card__item">
                        <h5 className="card__item-title">
                            В поликлинике
                        </h5>
                        <div className="card__item-text">
                            На приёме у врача
                        </div>
                    </div>
                    <div className="card__item">
                        <h5 className="card__item-title">
                            На работе
                        </h5>
                        <div className="card__item-text">
                            С коллегами или клиентами
                        </div>
                    </div>
                    <div className="card__item">
                        <h5 className="card__item-title">
                            В учёбе
                        </h5>
                        <div className="card__item-text">
                            На уроках и лекциях, в общении с преподавателями
                        </div>
                    </div>
                </div>
            </section>
            <section className='seventh container'>
                <h3 className="seventh__title">Преимущества</h3>
                <div className="seventh__subtitle">
                    Почему стоит выбрать Dialog?
                </div>

                <div className="seventh__card card">
                    <div className="card__item">
                        <h5 className="card__item-title">
                            Быстро и проcто
                        </h5>
                        <div className="card__item-text">
                            Перевод в режиме реального времени. Текст с переводом сразу выводится на экран.
                        </div>
                    </div>
                    <div className="card__item">
                        <h5 className="card__item-title">
                            Бесплатно
                        </h5>
                        <div className="card__item-text">
                            Услуги профессионального переводчика жестового языка могут быть дорогими и недоступными. Dialog — это бесплатное решение для всех, у кого есть смартфон.
                        </div>
                    </div>
                    <div className="card__item">
                        <h5 className="card__item-title">
                            Точность<br /> распознавания
                        </h5>
                        <div className="card__item-text">
                            Приложение создано на основе искусственного интеллекта, который постоянно обучается на больших объемах данных, включая разнообразные жесты и их вариации.
                        </div>
                    </div>
                </div>
            </section>
        </>

    )
}

export default Seventh