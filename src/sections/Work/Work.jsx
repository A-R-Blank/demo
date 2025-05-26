import './Work.scss'

const Work = () => {


    return (
        <section className='work container'>
            <h3 className="work__title">Как это работает?</h3>
            <div className="work__body">
                <div className="work__block block block__one-bg">
                    <div className="block__mobile mobile">
                        <p className='mobile__text'>Здравствуйте! Я не слышу. Хочу поговорить с Вами
                            на жестовом языке.
                            <br />
                            <br />
                            В моем телефоне есть переводчик.
                            Он переведет все,
                            что я скажу в текст.
                            <br />
                            <br />
                            Вы готовы со мной поговорить?
                        </p>
                        <div className="mobile__wrapper">
                            <p className="mobile__wrapper-text">Я нажму эту кнопку
                                и буду говорить “жестами”,
                                перевод будет через
                                6 секунд
                            </p>
                        </div>
                        <div className="mobile__record-btn record-btn"></div>
                    </div>

                    <div className="block__body">
                        <div className="block__body-header">
                            <div className="block__body-num">1</div>
                            <h5 className="block__body-title">Откройте Dialog <br />
                                на вашем устройстве</h5>
                        </div>
                        <div className="block__body-img"></div>
                        <div className="block__body-market market">
                            <a className="market-orange" href="/"><img src="google_play.png" alt="" height={68} width={200} /></a>
                            <a className="market-orange" href="/"><img src="app_store.png" alt="" height={59} width={200} /></a>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default Work