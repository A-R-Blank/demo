import Section from '@/layouts/Section';
import HowItWorksBlock from '@/components/HowItWorksBlock';
import Button from '@/components/Button';
import { howItWorksSteps } from './howItWorksData';
import './HowItWorks.scss';

const HowItWorks = () => {
  return (
    <Section
      className="how-it-works"
      ariaLabel="Как это работает?"
      title="Как это работает?"
      id="how-it-works"
      hasContainer = {false}
    >
      <div  className="how-it-works__blocks">
        {howItWorksSteps.map((step, index) => (
          <HowItWorksBlock key={index} {...step} />
        ))}
      </div>

      <div className="how-it-works__action">
        <Button
          label="Попробовать"
          className="button__main button__violet"
        />
      </div>
    </Section>
  );
};

export default HowItWorks;