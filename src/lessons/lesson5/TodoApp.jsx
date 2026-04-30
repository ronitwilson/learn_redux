import React, { useState } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import store from './store.js'
import { addTodo, toggleTodo, removeTodo, clearCompleted } from './actions.js'
// TODO 4: also import setFilter

const FILTERS = ['all', 'active', 'completed']

function TodoList() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  // TODO 4: Read the current filter status from state.filters.status
  //   const status = useSelector(state => state.filters.status)
  //   Note: state.filters — not state.status — because combineReducers added a level.
  const status = 'all'  // ← replace this line

  // TODO 5: Read the todos array from state.todos.todos
  //   const todos = useSelector(state => state.todos.todos)
  //   Note: state.todos.todos — the first .todos is the slice key, second is the array.
  const todos = []  // ← replace this line

  // TODO 6: Compute visibleTodos by filtering todos based on status.
  //   if status === 'all'       → show all todos
  //   if status === 'active'    → todos.filter(t => !t.done)
  //   if status === 'completed' → todos.filter(t => t.done)
  const visibleTodos = todos  // ← replace this line

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    dispatch(addTodo(text.trim()))
    setText('')
  }

  return (
    <div>
      <h2>Lesson 5 — combineReducers</h2>
      <p className="lesson-intro">
        State is split into two slices: <code>todos</code> and <code>filters</code>.
        Start with <code>filtersReducer.js</code> (TODOs 1–3), then wire the
        filter bar below (TODOs 4–6).
      </p>

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a todo…"
        />
        <button type="submit" className="btn-primary">Add</button>
      </form>

      <div className="filter-bar">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-btn ${status === f ? 'active' : ''}`}
            // TODO 4: onClick={() => dispatch(setFilter(f))}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        {todos.some(t => t.done) && (
          <button className="btn-secondary" onClick={() => dispatch(clearCompleted())}>
            Clear completed
          </button>
        )}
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

      {visibleTodos.length === 0 && todos.length > 0 && (
        <p className="empty">No {status} todos.</p>
      )}
      {todos.length === 0 && (
        <p className="empty">No todos yet — add some above!</p>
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
