import './ContactForm.scss'

const ContactForm = () => {
    return (
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="contact-form__row contact-form__row--full-width">
                <div className="contact-form__input-group">
                    <textarea
                        id="contact-message"
                        name="message"
                        placeholder="Ваше сообщение"
                        className="contact-form__textarea"
                        required
                    />
                </div>
            </div>

            <div className="contact-form__row contact-form__row--full-width">
                <div className="contact-form__input-group">
                    <input
                        type="email"
                        id="contact-email"
                        name="email"
                        placeholder="Ваш e-mail"
                        className="contact-form__input"
                        required
                    />
                </div>
            </div>

            <div className="contact-form__row contact-form__row--split">
                <div className="contact-form__input-group contact-form__input-group--name">
                    <input
                        type="text"
                        id="contact-name"
                        name="name"
                        placeholder="Ваше имя"
                        className="contact-form__input"
                        required
                    />
                </div>
                <button type="submit" className="contact-form__submit">
                    Отправить
                </button>
            </div>
        </form>
    );
};

export default ContactForm