// app/src/components/CameraView.jsx
import './CameraView.scss';
import { useState, useRef, useEffect } from 'react'

const CameraView = ({ onTextReceived, onLoadingState }) => {
	const videoRef = useRef(null)
	const mediaRecorderRef = useRef(null)
	const streamRef = useRef(null)
	const sessionIdRef = useRef(null)
	const chunkIndexRef = useRef(0)

	const [isRecording, setIsRecording] = useState(false)
	const [isCameraAllowed, setIsCameraAllowed] = useState(false)
	const [error, setError] = useState('')
	const [recordingTime, setRecordingTime] = useState(0)

	const formatFileSize = (bytes) => {
		if (bytes === 0) return '0 Bytes'
		const k = 1024
		const sizes = ['Bytes', 'KB', 'MB', 'GB']
		const i = Math.floor(Math.log(bytes) / Math.log(k))
		return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
	}

	const validateChunk = (chunk) => {
		if (!chunk || !(chunk instanceof Blob)) {
			console.error('Невалидный чанк (не Blob или undefined)')
			return false
		}
		if (chunk.size === 0) {
			console.warn('Пустой чанк (размер 0 байт) - пропускаем отправку')
			return false
		}
		if (!sessionIdRef.current) {
			console.error('Session ID не установлен')
			return false
		}
		return true
	}

	const sendChunk = async (chunk, isFinal = false) => {
		const isFinalSignal = isFinal && chunk.size === 0;

		if (!isFinalSignal && !validateChunk(chunk)) {
			console.warn('Чанк не прошел валидацию, отправка пропущена:', chunk);
			return;
		}

		if (process.env.NODE_ENV === 'development') {
			console.log(`[DEV SIM] Отправка чанка. Индекс: ${chunkIndexRef.current}, Финальный: ${isFinal}, Размер: ${formatFileSize(chunk.size)}`);

			if (isFinal) { 
				console.log('[DEV SIM] Финальный чанк/сигнал. Запуск симуляции обработки...');
				onLoadingState(true); 

				// Имитация задержки обработки (2-5 секунд)
				const delay = 2000 + Math.random() * 3000;
				setTimeout(() => {
					const simulatedResponses = [
						"Привет! Как дела?",
						"Спасибо, хорошо! А у вас?",
					];
					const randomIndex = Math.floor(Math.random() * simulatedResponses.length);
					const simulatedText = simulatedResponses[randomIndex];

					console.log('[DEV SIM] Симуляция завершена. Результат:', simulatedText);
					onTextReceived(simulatedText); 
					onLoadingState(false);
				}, delay);

				chunkIndexRef.current++;
				return;
			}

			console.log(`[DEV SIM] Промежуточный чанк ${chunkIndexRef.current} (размер: ${formatFileSize(chunk.size)}) - реальная отправка пропущена.`);
			chunkIndexRef.current++; 
			return; 
		}

	
		try {
			const formData = new FormData()
			formData.append('sessionId', sessionIdRef.current)
			formData.append('chunkIndex', chunkIndexRef.current.toString())
			formData.append('isFinal', isFinal.toString())
			formData.append('file', chunk, `chunk-${sessionIdRef.current}-${chunkIndexRef.current}.webm`)

			console.log(`Отправка чанка ${chunkIndexRef.current} на сервер, финальный: ${isFinal}, размер: ${formatFileSize(chunk.size)}`)

			const controller = new AbortController()
			const timeoutId = setTimeout(() => controller.abort(), 10000)

			const response = await fetch('/api/upload-video', {
				method: 'POST',
				body: formData,
				signal: controller.signal
			})

			clearTimeout(timeoutId)

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`)
			}

			if (isFinal) {
				onLoadingState(true)
				const responseData = await response.text()
				console.log('Получен финальный результат от сервера:', responseData)
				onTextReceived(responseData) 
				onLoadingState(false)
			} else {
				console.log(`Чанк ${chunkIndexRef.current} успешно отправлен.`)
			}

			chunkIndexRef.current++

		} catch (error) {
			console.error('Ошибка при отправке чанка:', error)
			let errorMessage = 'Неизвестная ошибка отправки данных.';
			if (error.name === 'AbortError') {
				errorMessage = 'Таймаут соединения с сервером.';
			} else if (error.name === 'TypeError') {
				errorMessage = 'Сетевая ошибка. Сервер недоступен.';
			} else {
				errorMessage = `Ошибка отправки: ${error.message}`;
			}
			setError(errorMessage);
			onLoadingState(false); 
		}
	}

	useEffect(() => {
		if (streamRef.current && videoRef.current) {
			videoRef.current.srcObject = streamRef.current
		}
	}, [isCameraAllowed])

	useEffect(() => {
		let intervalId
		if (isRecording) {
			intervalId = setInterval(() => {
				setRecordingTime(prev => prev + 1)
			}, 1000)
		} else {
			setRecordingTime(0)
		}
		return () => { if (intervalId) clearInterval(intervalId) }
	}, [isRecording])

	useEffect(() => {
		if (isRecording) {
			const timer = setTimeout(() => {
				stopRecording()
				setError('Автоматическая остановка записи через 60 секунд')
			}, 60000)
			return () => clearTimeout(timer)
		}
	}, [isRecording])

	const requestCameraAccess = async () => {
		setError('');
		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: { facingMode: 'user' },
				audio: false
			})
			streamRef.current = stream
			setIsCameraAllowed(true)
			setError('')
			if (videoRef.current) {
				videoRef.current.srcObject = stream
				videoRef.current.onloadedmetadata = () => {
					videoRef.current.play().catch(err => {
						console.error('Ошибка воспроизведения видео:', err)
						setError('Не удалось запустить предпросмотр.')
					})
				}
			}
		} catch (err) {
			console.error('Ошибка доступа к камере:', err)
			if (err.name === 'NotAllowedError') {
				setError('Доступ к камере запрещен. Разрешите в настройках браузера.')
			} else {
				setError('Не удалось получить доступ к камере.')
			}
		}
	}

	const startRecording = async () => {
		if (!streamRef.current) {
			setError('Сначала разрешите доступ к камере')
			return
		}

		let mimeType = 'video/webm;codecs=vp9'
		if (!MediaRecorder.isTypeSupported(mimeType)) {
			mimeType = 'video/webm;codecs=vp8'
			if (!MediaRecorder.isTypeSupported(mimeType)) {
				mimeType = 'video/webm'
				if (!MediaRecorder.isTypeSupported(mimeType)) {
					mimeType = '' 
				}
			}
		}

		const options = { mimeType: mimeType || undefined, videoBitsPerSecond: 1000000, audioBitsPerSecond: 0 }

		try {
			const mediaRecorder = new MediaRecorder(streamRef.current, options)
			mediaRecorderRef.current = mediaRecorder

			sessionIdRef.current = crypto.randomUUID()
			chunkIndexRef.current = 0

			mediaRecorder.ondataavailable = (event) => {
				if (event.data.size > 0) {
					sendChunk(event.data, false) 
				}
			}

			mediaRecorder.onstop = () => {
				// Отправляем пустой финальный сигнал
				const finalBlob = new Blob([], { type: mimeType || 'video/webm' });
				sendChunk(finalBlob, true);
				console.log("Запись остановлена, отправлен финальный сигнал.");
			}

			mediaRecorder.start(1000) 
			setIsRecording(true)
			setError('')

		} catch (err) {
			console.error('Ошибка при запуске записи:', err)
			setError('Ошибка при запуске записи.')
		}
	}

	const stopRecording = () => {
		if (mediaRecorderRef.current && isRecording) {
			mediaRecorderRef.current.stop()
			setIsRecording(false)
		}
	}

	const formatTime = (seconds) => {
		const mins = Math.floor(seconds / 60)
		const secs = seconds % 60
		return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
	}

	// Очистка ресурсов
	useEffect(() => {
		return () => {
			stopRecording();
			if (streamRef.current) {
				streamRef.current.getTracks().forEach(track => track.stop());
			}
		};
	}, []);

	return (
		<div className="camera-view">
			{!isCameraAllowed && (
				<div className="camera-access-request">
					<p>Для распознавания жестов необходим доступ к камере</p>
					<button onClick={requestCameraAccess} className="access-button">
						Разрешить доступ к камере
					</button>
				</div>
			)}

			{isCameraAllowed && (
				<>
					<video ref={videoRef} autoPlay playsInline muted className="video-stream" />

					<div className="recording-info">
						{isRecording && (
							<div className="recording-timer">⏺️ Запись: {formatTime(recordingTime)}</div>
						)}
					</div>

					<div className="record-button">
						<button
							onClick={isRecording ? stopRecording : startRecording}
							className={`record-btn ${isRecording ? 'recording' : ''}`}
							disabled={!isCameraAllowed}
							aria-label={isRecording ? "Остановить запись" : "Начать запись"}
						>
							{isRecording ? <div className="record-indicator"></div> : null}
						</button>
					</div>
				</>
			)}

			{error && <div className="error-message"><p>{error}</p></div>}
		</div>
	)
}

export default CameraView