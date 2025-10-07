export const howItWorksSteps = [
  {
    stepNumber: 1,
    title: 'Начните запись жестов',
    description: 'Нажмите кнопку «Запись» и покажите жесты',
    screenProps: {
      imageSrc: {
        desktop: '../../assets/images/user1.png', 
        mobile: '../../assets/images/user1-mobile.png'
      },
      content: 'Нажмите «Старт», покажите жесты, затем «Стоп» — здесь появится перевод',
    },
  },
  {
    stepNumber: 2,
    title: 'Завершите запись жестов',
    description: 'Нажмите кнопку «Стоп» — начнется перевод жестов',
    screenProps: {
      imageSrc: {
        desktop: '../../assets/images/user2.png',
        mobile: '../../assets/images/user2-mobile.png'
      },
      content: 'Запоминаем жесты...',
    },
  },
  {
    stepNumber: 3,
    title: 'Прочитайте перевод',
    description: 'Не более 20 секунд и здесь появится перевод',
    screenProps: {
      imageSrc: {
        desktop: '../../assets/images/user3.png',
        mobile: '../../assets/images/user3-mobile.png'
      },
      content: 'Привет! Как дела?',
    },
  },
];