import ContactForm from '@/components/ContactForm';
import './ContactSection.scss'

const ContactSection = () => {
    return (
        <section className="contact container">
            <h3 className="contact__title">Идеи, вопросы, предложения</h3>
            <div className="contact__subtitle">
                Пишите нам на почту
                <span className="contact__subtitle-violet"><a href="mailto:support@dialog.com "> support@dialog.com </a></span>
            </div>

            <div className="contact__form">
                <ContactForm />
            </div>
        </section>
    );
};


export default ContactSection