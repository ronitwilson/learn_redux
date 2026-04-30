import { useSelector } from 'react-redux'

// This component has NO props. It gets everything it needs directly from the store.
// That's the point — Redux eliminates prop drilling.

// TODO 1: Read the todos array from the store.
//   const todos = useSelector(state => state.todos)

// TODO 2: Compute total, done, and remaining:
//   const total     = todos.length
//   const done      = todos.filter(t => t.done).length
//   const remaining = total - done

// TODO 3: Render the stats inside <div className="stats">:
//   `{total} total / {done} done / {remaining} remaining`

export default function TodoStats() {
  // Your code here — replace this placeholder return when ready.
  return (
    <div className="stats">
      📊 Complete the TODOs in <code>TodoStats.jsx</code> to see live stats here.
    </div>
  )
}
