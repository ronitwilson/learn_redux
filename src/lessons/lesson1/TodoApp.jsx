import React, { useState } from 'react'
import { addTodo } from './actions.js'
// TODO 4: also import removeTodo and toggleTodo here

// ActionInspector renders an action object as pretty-printed JSON.
// Since there's no store yet, this is our window into what an "action" actually looks like.
function ActionInspector({ action }) {
  if (!action) {
    return (
      <div className="action-inspector">
        <span className="placeholder">← submit the form or click a button to see an action object</span>
      </div>
    )
  }
  return (
    <div className="action-inspector">
      <pre>{JSON.stringify(action, null, 2)}</pre>
    </div>
  )
}

export default function TodoApp() {
  const [text, setText] = useState('')
  const [lastAction, setLastAction] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    // addTodo() creates an action object. We display it — no store or reducer yet.
    const action = addTodo(text.trim())
    setLastAction(action)
    setText('')
  }

  return (
    <div>
      <h2>Lesson 1 — Actions &amp; Action Creators</h2>
      <p className="lesson-intro">
        No store yet — just observe what action objects look like.
        Open <code>actions.js</code> and complete TODOs 1–4, then come back here for TODO 4a–4b.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type a todo text…"
        />
        <button type="submit" className="btn-primary">Add Todo</button>
      </form>

      {/* TODO 4a: Add a "Remove #1" button below.
            On click, create the action and show it:
              const action = removeTodo(1)
              setLastAction(action)
      */}

      {/* TODO 4b: Add a "Toggle #1" button below.
            On click:
              const action = toggleTodo(1)
              setLastAction(action)
      */}

      <h3 style={{ marginTop: '1.5rem' }}>Last Action Object:</h3>
      <ActionInspector action={lastAction} />
    </div>
  )
}
