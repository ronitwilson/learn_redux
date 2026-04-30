import React, { useState } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import store from './store.js'
import { addTodo, toggleTodo, removeTodo } from './actions.js'

// TodoList is the inner component — it uses Redux hooks to read/write state.
// It MUST be rendered inside <Provider> (see the bottom of this file).
function TodoList() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  // TODO 1: Read the todos array from the Redux store.
  //
  // Replace the empty array below with:
  //   useSelector(state => state.todos)
  //
  // useSelector subscribes this component to the store. Any time state.todos
  // changes, React re-renders this component automatically.
  const todos = []  // ← replace this line

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    // EXAMPLE: useDispatch + action creator — study this pattern, then use it below.
    dispatch(addTodo(text.trim()))
    setText('')
  }

  return (
    <div>
      <h2>Lesson 3 — Redux Store</h2>
      <p className="lesson-intro">
        Same todo list as Lesson 2, now backed by a real Redux store.
        Complete the TODOs in this file. Open Redux DevTools in the browser
        to watch every action flow through the store.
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
            {/* TODO 2: Add a checkbox input.
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => dispatch(toggleTodo(todo.id))}
            */}

            <span className={`text ${todo.done ? 'done' : ''}`}>
              {todo.text}
            </span>

            {/* TODO 3: Add a Delete button.
                  className="btn-danger"
                  onClick={() => dispatch(removeTodo(todo.id))}
            */}
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="empty">No todos yet — add one above!</p>
      )}
    </div>
  )
}

// Provider makes the Redux store accessible to every component inside it.
// useSelector and useDispatch only work inside a Provider tree.
// In a real app the Provider wraps the whole app in main.jsx.
export default function TodoApp() {
  return (
    <Provider store={store}>
      <TodoList />
    </Provider>
  )
}
