// src/sections/ContactFormSection/ContactFormSection.jsx
import Section from '@/layouts/Section'
import ContactForm from '@/components/ContactForm'
import './ContactFormSection.scss'

const ContactFormSection = () => {
  const sectionTitle = (
    <>Идеи, вопросы, предложения</>
  );

  const sectionDescription = (
    <p className="contact-form-section__subtitle">
      Пишите нам на почту{' '}
      <span className="contact-form-section__highlight">
        <a href="mailto:lad-academy@lad24.ru">lad-academy@lad24.ru</a>
      </span>
    </p>
  )

  return (
    <Section
      className="contact-form-section" 
      ariaLabel="Контактная форма"
      title={sectionTitle} 
      description={sectionDescription}
      layout="twoColumns"
      id="contact"
    >
      <div className="contact-form-section__form-wrapper">
        <ContactForm />
      </div>
    </Section>
  );
};

export default ContactFormSection;