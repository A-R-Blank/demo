// app/src/App.jsx
import { useState } from 'react'
import CameraView from './components/CameraView/CameraView'
import TextResult from './components/TextResult/TextResult'

function App() {
  const [text, setText] = useState('') //  хранения результата
  const [isLoading, setIsLoading] = useState(false) // индикатор загрузки

  const handleTextReceived = (newText) => {
    setText(newText) 
  }

  const handleLoadingState = (loading) => {
    setIsLoading(loading) 
  }

  return (
    <div className="app-container">
      <div className="main-content">
        <CameraView
          onTextReceived={handleTextReceived} 
          onLoadingState={handleLoadingState}  
        />
        <TextResult text={text} isLoading={isLoading} />
      </div>
    </div>
  )
}

export default App