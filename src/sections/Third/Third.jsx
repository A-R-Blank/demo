import Section from '@/layouts/Section'
import './Third.scss'

const Third = () => {

    return (
        <section className='third container'>
            <h3 className="third__title">Какие способы еще есть и в чём их
                <span className="third__title-yellow">сложность?</span></h3>
            <div className="third__subtitle">Методы, которые так или иначе используют зрительное восприятие и работают только при условии готовности обеих сторон <span className="third__subtitle-violet"> идти на компромисс</span></div>

            <div className="third__card card">
                <div className="card__item">
                    <h5 className="card__item-title">
                        Чтение по губам +<br />устная речь
                    </h5>
                    <div className="card__item-text">
                        Не всегда надежный способ для глухих и слабослышащих, так как требует идеальных условий: хорошего освещения, четкой артикуляции говорящего, знания контекста разговора и так далее.
                    </div>
                    <a href="/" className="card__item-link">Узнать больше</a>
                </div>
                <div className="card__item">
                    <h5 className="card__item-title">
                        Письменное общение
                    </h5>
                    <div className="card__item-text">
                        Не все слышащие готовы идти навстречу, например общаться письменно. Особенно в ситуациях, где важна оперативность, например в поликлинике или на работе.
                    </div>
                    <a href="/" className="card__item-link">Узнать больше</a>
                </div>
                <div className="card__item">
                    <h5 className="card__item-title">
                        Услуги переводчика
                    </h5>
                    <div className="card__item-text">
                        В России профессиональных переводчиков жестового языка очень мало — около 1000 на всю страну.
                    </div>
                    <a href="/" className="card__item-link">Узнать больше</a>
                </div>
            </div>
        </section>
    )
}

export default Third