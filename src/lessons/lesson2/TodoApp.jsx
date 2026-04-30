import React, { useReducer, useState } from 'react'
import { todosReducer } from './reducer.js'
import { addTodo, toggleTodo, removeTodo } from './actions.js'

// useReducer is React's built-in hook that takes your reducer function.
// It behaves EXACTLY like a Redux store — just local to this component.
//
//   const [state, dispatch] = useReducer(reducer, initialState)
//
// Redux's createStore (Lesson 3) does the same thing, but makes the state
// globally available to any component in the tree.

export default function TodoApp() {
  const [state, dispatch] = useReducer(todosReducer, { todos: [] })
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    dispatch(addTodo(text.trim()))  // same dispatch(actionCreator()) pattern as Redux!
    setText('')
  }

  return (
    <div>
      <h2>Lesson 2 — Reducers</h2>
      <p className="lesson-intro">
        This uses React's <code>useReducer</code> — the same <code>(state, action) =&gt; newState</code> pattern
        as Redux, just local to this component. Open <code>reducer.js</code> and complete TODOs 1–3
        first, then come back for TODOs 4–5 below.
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
        {state.todos.map(todo => (
          <li key={todo.id} className="todo-item">
            {/* TODO 4: Add a checkbox input here.
                  Props to set:
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => dispatch(toggleTodo(todo.id))}
            */}

            <span className={`text ${todo.done ? 'done' : ''}`}>
              {todo.text}
            </span>

            {/* TODO 5: Add a Delete button here.
                  Props to set:
                    className="btn-danger"
                    onClick={() => dispatch(removeTodo(todo.id))}
            */}
          </li>
        ))}
      </ul>

      {state.todos.length === 0 && (
        <p className="empty">No todos yet — add one above!</p>
      )}
    </div>
  )
}
