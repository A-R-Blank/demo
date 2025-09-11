// mock-server.js
import express from "express"
import multer from "multer"
import cors from "cors"

const app = express()
const upload = multer({ storage: multer.memoryStorage() })

app.use(cors())
app.use(express.json())

// моковый эндпойнт для загрузки видео
app.post("/api/upload-video", upload.single("file"), (req, res) => {
  const { sessionId, chunkIndex, isFinal } = req.body

  console.log(
    `Received chunk ${chunkIndex} for session ${sessionId}, final: ${isFinal}`
  )

  if (isFinal === "true") {
    // имитация обработки жестов
    setTimeout(() => {
      const responses = [
        "Привет! Как дела?",
        "Спасибо, хорошо!",
        "Ловит даже на парковке!",
        "Покажите жесты медленнее",
      ]
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)]
      res.send(randomResponse)
    }, 3000)
  } else {
    res.status(200).send("Chunk received")
  }
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Мок сервер запущен на порту ${PORT}`)
})
