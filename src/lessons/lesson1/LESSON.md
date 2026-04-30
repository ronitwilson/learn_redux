# Lesson 1 — Actions & Action Creators

## The Mental Model

Redux state only changes in response to **events**. An action is how you describe an event.
It's a plain JavaScript object — nothing special.

```js
{ type: 'ADD_TODO', payload: 'Buy milk' }
```

That's an action. A type string says *what* happened. A payload carries *the data*.

---

## Action Type Constants

```js
// Bad — a typo here silently does nothing, hard to debug:
dispatch({ type: 'ADD_TODOO', payload: text })

// Good — a typo here throws a ReferenceError immediately:
export const ADD_TODO = 'ADD_TODO'
dispatch({ type: ADD_TODO, payload: text })
```

The constant's *value* is just a string. The constant's *name* is what gives you safety.

---

## Action Creators

An action creator is a function that returns an action object:

```js
export function addTodo(text) {
  return { type: ADD_TODO, payload: text }
}

// Usage:
const action = addTodo('Buy milk')
// → { type: 'ADD_TODO', payload: 'Buy milk' }
```

**Why bother?** Single source of truth for the action's shape. If you ever need to change
the payload structure, you change it in one place, not everywhere you dispatch.

---

## The Flux Standard Action Convention

By convention, actions follow this shape:

```js
{
  type: 'ACTION_NAME',   // required string
  payload: ...,          // data — any value
  error: true,           // optional — true when payload is an Error object
  meta: ...,             // optional — extra info not part of the payload
}
```

In practice, you'll mostly use `type` and `payload`.

---

## Your TODOs

1. Open `actions.js` — define `REMOVE_TODO` and `TOGGLE_TODO` constants.
2. Write `removeTodo(id)` and `toggleTodo(id)` action creators.
3. Back in `TodoApp.jsx` — add buttons that call the new creators and display the result.

**When done:** clicking "Remove #1" should show `{ type: 'REMOVE_TODO', payload: 1 }` in the inspector.

---

## What's Next

Right now actions are just objects — no one acts on them.
In **Lesson 2**, you'll write the **reducer** that decides what to do with each action.
