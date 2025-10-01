// src/sections/HowItWorks/howItWorksData.js

export const howItWorksSteps = [
  {
    stepNumber: 1,
    title: "Начните запись жестов",
    description: "Нажмите кнопку «Запись» и покажите жесты",
    screenProps: {
      imageSrc: "../../assets/images/user1.png", // Путь может измениться — уточни по структуре
      content: "Нажмите «Старт», покажите жесты, затем «Стоп» — здесь появится перевод",
    },
  },
  {
    stepNumber: 2,
    title: "Завершите запись жестов",
    description: "Нажмите кнопку «Стоп» — начнется перевод жестов",
    screenProps: {
      imageSrc: "/src/assets/images/user2.png",
      content: "Запоминаем жесты...",
    },
  },
  {
    stepNumber: 3,
    title: "Прочитайте перевод",
    description: "Не более 20секунд и здесь появится перевод",
    screenProps: {
      imageSrc: "/src/assets/images/user3.png",
      content: "Привет! Как дела?",
    },
  },
];