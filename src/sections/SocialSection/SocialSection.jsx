import './SocialSection.scss'

const SocialSection = () => {

    return (
        <section className='social container'>
            <div className="social__card">
                <div className="social__card-body">
                    <h3 className="social__card-title">Мы в соцсетях</h3>
                    <p className="social__card-text">Подписывайтесь, чтобы быть в курсе обновлений, участвовать в конкурсах и делиться своими историями.</p>
                    <div className="social__card-social">
                        <img src="tg.png" alt="" height={110} width={110}/>
                        <img src="vk.png" alt="" height={110} width={110}/>
                    </div>
                </div>
                <div className="social__img"></div>
            </div>
        </section>
    )
}

export default SocialSection