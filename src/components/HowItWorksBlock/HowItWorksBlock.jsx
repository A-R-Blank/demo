import classNames from 'classnames';
import Screen from '@/components/Screen';
import './HowItWorksBlock.scss';

const HowItWorksBlock = ({ stepNumber, title, description, screenProps = {} }) => {
  const isReversed = stepNumber === 2;

  const getArrowPath = () => {
    if (isReversed) {
      return "M21 0 V150 A60 60 0 0 0 48 177 H410";
    }
    return "M21 0 V150 A60 60 0 0 0 48 177 H570";
  };

  return (
    <div
      className={classNames('how-it-works-block', {
        'how-it-works-block--reversed': isReversed,
      })}
    >
      <div className="how-it-works-block__content">
        <div className="how-it-works-block__text">
          <div className="how-it-works-block__number">{stepNumber}</div>
          <h4 className="how-it-works-block__title">{title}</h4>
          <p className="how-it-works-block__desc">{description}</p>
        </div>

        <div className="how-it-works-block__visual">
          <Screen {...screenProps} />
        </div>
      </div>

      <svg className="how-it-works-block__arrow" viewBox="0 0 570 203">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--color-violet-accent)" />
          </marker>
        </defs>
        <path
          d={getArrowPath()}
          stroke="var(--color-violet-accent-text)"
          strokeWidth="2"
          fill="none"
          markerEnd="url(#arrowhead)"
        />
      </svg>
    </div>
  );
};

export default HowItWorksBlock;