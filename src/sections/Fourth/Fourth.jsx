import Button from '@/components/Button'
import './Fourth.scss'

const Fourth = () => {

    return (
        <section className='fourth container'>
            <div className="fourth__card">
                <div className="fourth__card-body">
                    <h3 className="fourth__card-title">Что мы предлагаем?</h3>
                    <h5>Онлайн-переводчик<br />
                        жестового языка Dialog</h5>
                    <p>Dialog распознаёт жесты через камеру и быстро переводит их в слова, делая общение между глухими и слышащими простым и комфортным.</p>
                    <Button
                        label={'Попробовать бесплатно'}
                        className='button__main button__main-card'
                    />
                </div>
                <div className="fourth__img"></div>
            </div>
        </section>
    )
}

export default Fourth