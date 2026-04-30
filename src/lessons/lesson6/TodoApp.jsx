import React, { useState } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import store from './store.js'
import { addTodo, toggleTodo, removeTodo, fetchTodosThunk } from './actions.js'

const FILTERS = ['all', 'active', 'completed']

function TodoList() {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const dispatch = useDispatch()

  // Destructure all three fields from state — loading and error are new here
  const { todos, loading, error } = useSelector(state => state)

  const visibleTodos = todos.filter(todo => {
    if (filter === 'active')    return !todo.done
    if (filter === 'completed') return todo.done
    return true
  })

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    dispatch(addTodo(text.trim()))
    setText('')
  }

  return (
    <div>
      <h2>Lesson 6 — Middleware &amp; Async</h2>
      <p className="lesson-intro">
        Middleware intercepts every dispatch. <code>redux-thunk</code> lets you dispatch
        async functions. Open the browser console to watch the logger middleware output.
        Complete TODOs 1–4 in <code>actions.js</code> and <code>reducer.js</code>, then TODOs 5–7 here.
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {/* TODO 7: Wire this button to dispatch(fetchTodosThunk).
              Change the onClick from () => {} to () => dispatch(fetchTodosThunk())
              Note: fetchTodosThunk() returns a function, not an action object.
              redux-thunk intercepts it and calls it with dispatch.
        */}
        <button className="btn-secondary" onClick={() => {}}>
          Load sample todos
        </button>
      </div>

      {/* TODO 5: Show a loading indicator while loading is true.
            {loading && <p className="loading">Loading…</p>}
      */}

      {/* TODO 6: Show an error message when error is not null.
            {error && <p className="error">{error}</p>}
      */}

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a todo…"
        />
        <button type="submit" className="btn-primary">Add</button>
      </form>

      <div className="filter-bar" style={{ marginTop: '0.75rem' }}>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul>
        {visibleTodos.map(todo => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />
            <span className={`text ${todo.done ? 'done' : ''}`}>
              {todo.text}
            </span>
            <button
              className="btn-danger"
              onClick={() => dispatch(removeTodo(todo.id))}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {visibleTodos.length === 0 && (
        <p className="empty">No todos yet.</p>
      )}
    </div>
  )
}

export default function TodoApp() {
  return (
    <Provider store={store}>
      <TodoList />
    </Provider>
  )
}
