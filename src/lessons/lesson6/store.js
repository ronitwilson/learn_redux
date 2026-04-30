import { legacy_createStore as createStore, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
import { todosReducer } from './reducer.js'

// Middleware sits between dispatch() and the reducer.
// It can inspect, modify, delay, or replace actions before they reach the reducer.
//
// The three-level curried signature is the standard Redux middleware shape:
//   store → next → action → { ... }
//
//   store  — gives you access to dispatch and getState
//   next   — calls the next middleware in the chain (or the real reducer dispatch)
//   action — the action being dispatched
const loggerMiddleware = store => next => action => {
  console.group(`%c action: ${action.type}`, 'color: #764abc; font-weight: bold')
  console.log('%c prev state', 'color: #9e9e9e', store.getState())
  console.log('%c action    ', 'color: #03a9f4', action)
  const result = next(action)  // pass action along the chain — this reaches the reducer
  console.log('%c next state', 'color: #4caf50', store.getState())
  console.groupEnd()
  return result
}

// applyMiddleware wraps dispatch so every call passes through the chain.
// Order matters: thunk MUST come before loggerMiddleware.
//   Without thunk first, loggerMiddleware would receive the function (thunk)
//   instead of the action object, and would try to log it — crashing.
const store = createStore(
  todosReducer,
  applyMiddleware(thunk, loggerMiddleware)
)

export default store
