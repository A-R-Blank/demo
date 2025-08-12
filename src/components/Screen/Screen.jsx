// src/components/Screen/Screen.jsx
import classNames from 'classnames'
import './Screen.scss'


const Screen = ({
  className,
  content, // Основной текст или контент
  bottomContent, // Контент внизу (например, "чтобы начать...")
  overlayContent, // Перекрывающий контент (например, второй экран)
  hasRecordButton = true, // Показывать кнопку записи?
  contentAlign = 'default', // 'default' | 'end'
  borderColorClass = '', // 'screen--border-orange' | 'screen--border-gray' | ''
  backgroundImageSrc, // URL фонового изображения
  backgroundImageClass = '', // Класс для стилизации фона
  ...restProps
}) => {
  const isContentAlignEnd = contentAlign === 'end';

  const screenClasses = classNames(
    'screen', // Базовый класс
    borderColorClass, // Класс цвета рамки
    {
      'screen--content-end': isContentAlignEnd, // Модификатор для выравнивания содержимого
      'screen--with-overlay': !!overlayContent, // Модификатор, если есть оверлей
    },
    className // Дополнительные классы
  );

  const backgroundStyle = backgroundImageSrc
    ? { backgroundImage: `url(${backgroundImageSrc})` }
    : {};

  return (
    <div className={screenClasses} {...restProps}>
      {/* Основное содержимое экрана */}
      <div className="screen__content">
        {content && <div className="screen__text">{content}</div>}
        {/* Обертка для нижнего контента и кнопки записи */}
        <div className="screen__actions">
          {bottomContent && <div className="screen__bottom-text">{bottomContent}</div>}
          {hasRecordButton && <div className="screen__record-btn record-btn"></div>}
        </div>
      </div>

      {/* Перекрывающий контент (например, второй экран) */}
      {overlayContent && <div className="screen__overlay">{overlayContent}</div>}

      {/* Фоновое изображение */}
      {backgroundImageSrc && (
        <div
          className={classNames('screen__background', backgroundImageClass)}
          style={backgroundStyle}
          aria-hidden="true" // Скрываем от скринридеров, так как это декоративный элемент
        />
      )}
    </div>
  );
};

export default Screen;