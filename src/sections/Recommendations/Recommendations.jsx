import React from 'react';
import Section from '@/layouts/Section';
import './RecommendationGrid.scss';

const RecommendationGrid = () => {
  return (
    <Section
      title={<h3 className='recommends__title'>Рекомендации по показу жестов</h3>}
      layout="twoColumns"
      className="recommends"
      hasContainer={false}
    >
      <div className="grid-container">
        <img src='../../../public/assets/lines/line_4.svg' className="line-icon line-1" alt="Линия 1" />
        <img src='../../../public/assets/lines/line_5.svg' className="line-icon line-2" alt="Линия 2" />
        <img src='../../../public/assets/lines/line_6.svg' className="line-icon line-3" alt="Линия 3" />
        <img src='../../../public/assets/lines/line_7.svg' className="line-icon line-4" alt="Линия 4" />
        <img src='../../../public/assets/lines/line_8.svg' className="line-icon line-5" alt="Линия 5" />
        <img src='../../../public/assets/lines/line_9.svg' className="line-icon line-6" alt="Линия 6" />

        <div className="grid-item item-3">Держите руки в кадре камеры</div>
        <div className="grid-item item-4">Показывайте жесты на уровне груди или плеч</div>
        <div className="grid-item item-6">Избегайте резких и слишком быстрых движений</div>
        <div className="grid-item item-7">Избегайте посторонних объектов в кадре</div>
        <div className="grid-item item-8">Соблюдайте паузы между фразами</div>
        <div className="grid-item item-9">Лицо и руки должны быть чётко видны, избегайте теней или засветки</div>
      </div>
    </Section>
  );
};

export default RecommendationGrid;