import React, { useState } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import store from './store.js'
import { addTodo, toggleTodo, removeTodo } from './actions.js'
// TODO 4: also import clearCompleted
import TodoStats from './TodoStats.jsx'

function TodoList() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()
  const todos = useSelector(state => state.todos)

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    dispatch(addTodo(text.trim()))
    setText('')
  }

  return (
    <div>
      <h2>Lesson 4 — Multiple Components</h2>
      <p className="lesson-intro">
        <code>TodoStats</code> reads from the same store as this list — with zero props passed to it.
        That's Redux's main superpower. Complete the TODOs in <code>TodoStats.jsx</code> first,
        then add the "Clear completed" feature below.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a todo…"
        />
        <button type="submit" className="btn-primary">Add</button>
      </form>

      <ul>
        {todos.map(todo => (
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

      {todos.length === 0 && (
        <p className="empty">No todos yet — add some above!</p>
      )}

      {/* TODO 4: Add a "Clear completed" button here.
            - Only show it when at least one todo is done:
                todos.some(t => t.done) && <button ...>
            - On click: dispatch(clearCompleted())
            - Use className="btn-secondary"
            - First complete TODO 5 in actions.js and reducer.js
      */}

      {/* TodoStats reads state.todos directly — no props needed */}
      <TodoStats />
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
