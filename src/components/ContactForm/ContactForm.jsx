import './ContactForm.scss'

const ContactForm = () => {

    return (
        <form className='form'>
            <textarea placeholder="Ваше сообщение" />
            <input type="email" placeholder="Ваш e-mail" />
            <div className="form__row">
                <input type="text" placeholder="Ваше имя" />
                <button type="submit">Отправить</button>
            </div>
        </form>
    )
}

export default ContactForm