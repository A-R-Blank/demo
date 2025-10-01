import './TextResult.scss';

const TextResult = ({ text, isLoading }) => { 

  return (
    <div className="text-result">
      {isLoading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Переводим жесты...</p>
        </div>
      )}
      {!isLoading && !text && (
        <p>Нажмите «Старт», покажите жесты, затем «Стоп» — здесь появится перевод</p>
      )}
      {!isLoading && text && (
        <div>
          <h3>Результат распознавания:</h3>
          <p>{text}</p> 
        </div>
      )}
    </div>
  )
}

export default TextResult