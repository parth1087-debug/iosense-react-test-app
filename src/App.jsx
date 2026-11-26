import { useEffect, useState, version } from 'react'
import './App.css'

const KEY = 'iosense-react-test-app.tasks'

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(tasks))
    } catch {
      // storage unavailable: keep tasks in memory only
    }
  }, [tasks])

  function addTask(e) {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setTasks((t) => [...t, { id: crypto.randomUUID(), text: value, done: false }])
    setText('')
  }

  const toggle = (id) =>
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))
  const remove = (id) => setTasks((t) => t.filter((x) => x.id !== id))

  const shown = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done,
  )
  const left = tasks.filter((t) => !t.done).length

  return (
    <main className="app">
      <header>
        <h1>IOSense React Test App</h1>
        <p className="muted">
          React + Vite test app. {left} of {tasks.length} task{tasks.length === 1 ? '' : 's'} left.
        </p>
      </header>

      <form className="add" onSubmit={addTask}>
        <input
          id="new-task"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New task"
          autoComplete="off"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters" role="group" aria-label="Show">
        {['all', 'active', 'done'].map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul className="list">
        {shown.length === 0 && (
          <li className="empty">{tasks.length ? 'Nothing here.' : 'No tasks yet. Add one above.'}</li>
        )}
        {shown.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <input
              type="checkbox"
              id={`t-${t.id}`}
              checked={t.done}
              onChange={() => toggle(t.id)}
            />
            <label htmlFor={`t-${t.id}`}>{t.text}</label>
            <button type="button" className="del" aria-label={`Delete ${t.text}`} onClick={() => remove(t.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>

      <footer className="muted">
        Built with React {version} and Vite
      </footer>
    </main>
  )
}
