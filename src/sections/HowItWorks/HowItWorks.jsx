// src/sections/HowItWorks/HowItWorks.jsx
import classNames from 'classnames';
import Section from '@/layouts/Section'; // Убедись, что импортируется правильный путь
import Screen from '@/components/Screen'; // Новый компонент
import './HowItWorks.scss'; // Создай/обнови этот файл для специфичных стилей секции

const HowItWorks = () => {
    // Данные для шагов
    const steps = [
        {
            id: 1,
            number: '1',
            title: (
                <>
                    Откройте Dialog <br />
                    на вашем устройстве
                </>
            ),
            // Фон для первого блока
            blockBackgroundClass: 'how-it-works__block-bg-one',
            // Содержимое первого экрана
            screenContent: (
                <>
                    Здравствуйте! Я не слышу. Хочу поговорить с Вами на жестовом языке.
                    <br />
                    <br />
                    В моем телефоне есть переводчик. Он переведет все, что я скажу в текст.
                    <br />
                    <br />
                    Вы готовы со мной поговорить?
                </>
            ),
            screenBottomContent: (
                <>
                    Я нажму эту кнопку и буду говорить “жестами”, перевод будет через 6 секунд
                </>
            ),
            // hasRecordButton: true, // По умолчанию true
            // contentAlign: 'default', // По умолчанию
            marketLinks: [
                { href: '/', src: 'google_play.png', alt: 'Google Play', height: 68, width: 200 },
                { href: '/', src: 'app_store.png', alt: 'App Store', height: 59, width: 200 },
            ],
        },
        {
            id: 2,
            number: '2',
            title: (
                <>
                    Нажмите на круглую кнопку<br />
                    внизу экрана
                </>
            ),
            // Нет специфического фона для блока 2 в оригинале
            // blockBackgroundClass: '',
            screenContent: null, // Нет основного текста на первом экране шага 2
            screenBottomContent: (
                <>
                    Нажмите для обработки речи на жестовом языке. Перевод в текст сразу выведется на экран.
                </>
            ),
            // hasRecordButton: true, // По умолчанию true
            contentAlign: 'end', // Выравниваем содержимое внизу
            // Экран с результатом (оверлей)
            overlayScreenContent: (
                <>
                    Здравствуйте!...
                </>
            ),
            overlayScreenHasRecordButton: false, // У оверлея нет кнопки
            descriptionText: 'чтобы начать распознавание жестов', // Текст под экранами
        },
        {
            id: 3,
            number: '3',
            title: (
                <>
                    Покажите телефон<br />
                    с переводом собеседнику
                </>
            ),
            // Фон для третьего блока
            blockBackgroundClass: 'how-it-works__block-bg-three',
            screenContent: null, // Нет основного текста на экране шага 3
            screenBottomContent: (
                <>
                    Здравствуйте! Меня беспокоят головные боли. Уже около недели, особенно утром после пробуждения
                </>
            ),
            // hasRecordButton: true, // По умолчанию true
            contentAlign: 'end', // Выравниваем содержимое внизу
            // Нет оверлея и описания для шага 3 в оригинале
        },
    ];

    return (
        <Section
            className="how-it-works" // Класс для стилизации секции
            ariaLabel="Как это работает?" // ARIA-метка
            title={<h3 className="how-it-works__title">Как это работает?</h3>} // Заголовок
            layout="default" // Используем layout по умолчанию
        >
            <div className="how-it-works__body">
                {steps.map((step) => (
                    <div
                        key={step.id}
                        className={classNames(
                            'how-it-works__block', // Базовый класс блока
                            step.blockBackgroundClass // Специфичный класс фона, если есть
                        )}
                    >
                        {/* Шаг 1 */}
                        {step.id === 1 && (
                            <>
                                <Screen
                                    content={step.screenContent}
                                    bottomContent={step.screenBottomContent}
                                    // hasRecordButton={step.hasRecordButton} // true по умолчанию
                                    // contentAlign={step.contentAlign} // 'default' по умолчанию
                                    borderColorClass="screen--border-gray" // Используем серую рамку
                                />
                                <div className="how-it-works__step-details">
                                    <div className="how-it-works__step-header">
                                        <div className="how-it-works__step-number">{step.number}</div>
                                        <h5 className="how-it-works__step-title">{step.title}</h5>
                                    </div>
                                    <div className="how-it-works__app-image"></div>
                                    <div className="how-it-works__app-stores market">
                                        {step.marketLinks.map((link, index) => (
                                            <a key={index} className="market-orange" href={link.href}>
                                                <img src={link.src} alt={link.alt} height={link.height} width={link.width} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Шаг 2 */}
                        {step.id === 2 && (
                            <div className="how-it-works__step-bottom">
                                <div className="how-it-works__step-header">
                                    <div className="how-it-works__step-number">{step.number}</div>
                                    <h5 className="how-it-works__step-title">{step.title}</h5>
                                </div>
                                <div className="how-it-works__screens"> {/* Изменить стили в SCSS на display: flex и gap */}
                                    {/* Первый экран */}
                                    <Screen
                                        bottomContent={step.screenBottomContent}
                                        contentAlign={step.contentAlign} // 'end'
                                        borderColorClass="screen--border-gray" // Используем серую рамку
                                    // Убираем overlayContent отсюда
                                    />
                                    {/* Второй экран (оверлей из оригинала) */}
                                    {step.overlayScreenContent && (
                                        <Screen
                                            content={step.overlayScreenContent}
                                            hasRecordButton={step.overlayScreenHasRecordButton} // false
                                            borderColorClass="screen--border-gray" // Используем серую рамку
                                            className="screen--overlay-second" // Дополнительный класс для стилизации второго экрана
                                        />
                                    )}
                                    {/* Текст под экранами */}
                                    {step.descriptionText && <p>{step.descriptionText}</p>}
                                </div>
                            </div>
                        )}

                        {/* Шаг 3 */}
                        {step.id === 3 && (
                            <div className="how-it-works__step-center">
                                <div className="how-it-works__step-header">
                                    <div className="how-it-works__step-number">{step.number}</div>
                                    <h5 className="how-it-works__step-title">{step.title}</h5>
                                </div>
                                <div className="how-it-works__screens">
                                    <Screen
                                        // content={step.screenContent} // null
                                        bottomContent={step.screenBottomContent}
                                        // hasRecordButton={step.hasRecordButton} // true по умолчанию
                                        contentAlign={step.contentAlign} // 'end'
                                        borderColorClass="screen--border-gray" // Используем серую рамку
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default HowItWorks;