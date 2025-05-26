// import Section from '@/layouts/Section'
import './Second.scss'

const Second = () => {

    return (
        <section className='second container'>
            <div className="second__body">
                <h3 className="second__title">Почему общаться непросто?</h3>
                <div className="second__subtitle">
                    Главная причина — <span className="second__subtitle-orange">разные способы<br />
                        восприятия информации</span>
                </div>

                <div className="second__text">
                    <p>Если слышащие спокойно могут полагаться на слух почти в любой ситуации, глухие могут компенсировать недостаток слуха, опираясь на зрительное восприятие. </p>
                    <p>Самый яркий пример — жестовый язык. Для глухих — это не просто естественный и удобный способ общения, но и целый мир уникальной культуры, эмоций и самовыражения.</p>
                    <p>Сегодня <span className="second__text-orange">жестовый язык остаётся средством общения глухих между собой</span>, ведь слышащим нет необходимости учить его.</p>
                </div>
                <div className="second__img"></div>
            </div>
        </section>
    )
}

export default Second