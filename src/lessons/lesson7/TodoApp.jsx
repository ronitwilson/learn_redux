import React, { useState } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import store from './store.js'
// Actions now come from slices — auto-generated, no separate actions.js file needed.
import { addTodo, toggleTodo, removeTodo, fetchTodos } from './todosSlice.js'
import { setFilter } from './filtersSlice.js'

const FILTERS = ['all', 'active', 'completed']

function TodoList() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  // Same useSelector pattern as before — RTK doesn't change how you READ state.
  // Note: items (not todos) — that's what todosSlice uses in its initialState.
  const { items: todos, loading, error } = useSelector(state => state.todos)
  const { status } = useSelector(state => state.filters)

  const visibleTodos = todos.filter(todo => {
    if (status === 'active')    return !todo.done
    if (status === 'completed') return todo.done
    return true
  })

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    // TODO 5: Verify this in the console — log addTodo('test') and see the auto-generated type:
    //   console.log(addTodo('test'))
    //   → { type: 'todos/addTodo', payload: 'test' }
    dispatch(addTodo(text.trim()))
    setText('')
  }

  return (
    <div>
      <h2>Lesson 7 — Redux Toolkit</h2>
      <p className="lesson-intro">
        Same app as Lesson 6, rewritten with RTK. Less boilerplate, same power.
        Complete TODOs 1–2 in <code>filtersSlice.js</code>, then TODOs 3–4 in <code>todosSlice.js</code>.
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {/* fetchTodos() is a createAsyncThunk — dispatching it returns a Promise */}
        <button className="btn-secondary" onClick={() => dispatch(fetchTodos())}>
          Load sample todos
        </button>
      </div>

      {loading && <p className="loading">Loading…</p>}
      {error   && <p className="error">{error}</p>}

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
            className={`filter-btn ${status === f ? 'active' : ''}`}
            onClick={() => dispatch(setFilter(f))}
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
