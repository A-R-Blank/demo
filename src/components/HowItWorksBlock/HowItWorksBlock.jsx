import classNames from 'classnames';
import Screen from '@/components/Screen';
import './HowItWorksBlock.scss';

const HowItWorksBlock = ({ stepNumber, title, description, screenProps = {} }) => {
    const isReversed = stepNumber === 2;

  const getArrowSrc = () => {
    if (isReversed) {
      return "../../public/how-it-works-arrow-left.svg.svg";
    }
    return "../../public/how-it-works-arrow-right.svg";
  };

  return (
    <div
      className={classNames('how-it-works-block', {
        'how-it-works-block--reversed': isReversed,
      })}
    >
      <div className="how-it-works-block__content">
        <div className="how-it-works-block__text">
          <div className="how-it-works-block__title-wrapper">
            <div className="how-it-works-block__number">{stepNumber}</div>
            <h4 className="how-it-works-block__title">{title}</h4>
          </div>
          <p className="how-it-works-block__desc">{description}</p>
        </div>

        <div className="how-it-works-block__visual">
          <Screen {...screenProps} />
        </div>
      </div>

      <img
        className={classNames('how-it-works-block__arrow', {
          'how-it-works-block__arrow--left': isReversed,
        })}
        src={getArrowSrc()}
        alt="Arrow"
      />
    </div>
  );
};

export default HowItWorksBlock;