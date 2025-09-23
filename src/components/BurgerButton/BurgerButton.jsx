import './BurgerButton.scss';
import classNames from 'classnames';

function BurgerButton(props) {
    const { className, extraAttrs } = props;

    const title = 'Открыть меню';

    return (
        <button
            className={classNames(className, 'burger-button')}
            type="button"
            aria-label={title}
            title={title}
            {...extraAttrs}
        >
            {/* иконка */}
            <img
                src="../../../../src/assets/icons/Icom-Menu.svg"
                width={20}
                height={12}
                alt="Меню"
                className="icon-menu"
            />
            
            <span className='burger-button_text'>Menu</span>
        </button>
    );
}

export default BurgerButton;