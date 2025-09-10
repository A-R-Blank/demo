import './Screen.scss';

const Screen = ({ imageSrc, content }) => {
  return (
    <div className="screen">
      <div className="screen__inner">
        <div className="screen__close" >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="screen__media">
          <div
            className="screen__image"
            style={{ backgroundImage: `url(${imageSrc})` }}
          />
        </div>

        <div className="screen__text">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
};

export default Screen;