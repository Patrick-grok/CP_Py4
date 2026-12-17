import { useEffect, useState } from "react"

export default function App() {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState("Подключение...")

  useEffect(() => {
    const es = new EventSource("http://localhost:8000/progress")

    es.addEventListener("progress", (e) => {
      const { progress } = JSON.parse(e.data)
      setProgress(progress)
      setStatus("Выполняется...")
    })

    es.addEventListener("complete", (e) => {
      setStatus(JSON.parse(e.data).message)
      es.close()
    })

    es.onerror = () => {
      setStatus("Соединение с сервером потеряно")
      es.close()
    }

    return () => es.close()
  }, [])

  return (
    <div style={{ fontFamily: "sans-serif", padding: 40 }}>
      <h1>Прогресс задачи</h1>
      <progress value={progress} max="100" style={{ width: 300 }} />
      <p>{progress}%</p>
      <p>{status}</p>
    </div>
  )
}
