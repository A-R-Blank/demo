// test-chunks.js
// тестируем передачу чанков
function testChunkUpload() {
  const testBlob = new Blob(["test data"], { type: "video/webm" })
  const formData = new FormData()

  formData.append("sessionId", "test-session-123")
  formData.append("chunkIndex", "0")
  formData.append("isFinal", "false")
  formData.append("file", testBlob, "test.webm")

  fetch("http://localhost:3001/api/upload-video", {
    method: "POST",
    body: formData,
  })
    .then((response) => response.text())
    .then((data) => console.log("Response:", data))
    .catch((error) => console.error("Error:", error))
}

// запуск теста
testChunkUpload()
