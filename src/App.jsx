import { Routes, Route, NavLink } from 'react-router-dom'
import Lesson1 from './lessons/lesson1/TodoApp.jsx'
import Lesson2 from './lessons/lesson2/TodoApp.jsx'
import Lesson3 from './lessons/lesson3/TodoApp.jsx'
import Lesson4 from './lessons/lesson4/TodoApp.jsx'
import Lesson5 from './lessons/lesson5/TodoApp.jsx'
import Lesson6 from './lessons/lesson6/TodoApp.jsx'
import Lesson7 from './lessons/lesson7/TodoApp.jsx'

const lessons = [
  { path: '/lesson1', label: '1 · Actions',    subtitle: 'Types & Creators' },
  { path: '/lesson2', label: '2 · Reducers',   subtitle: 'Pure functions' },
  { path: '/lesson3', label: '3 · Store',      subtitle: 'Provider & hooks' },
  { path: '/lesson4', label: '4 · Components', subtitle: 'Prop-free sharing' },
  { path: '/lesson5', label: '5 · Slices',     subtitle: 'combineReducers' },
  { path: '/lesson6', label: '6 · Async',      subtitle: 'Middleware & Thunk' },
  { path: '/lesson7', label: '7 · RTK',        subtitle: 'Redux Toolkit' },
]

function Home() {
  return (
    <div>
      <h1 style={{ color: '#764abc', marginBottom: '0.5rem' }}>Learn Redux</h1>
      <p style={{ color: '#666', marginBottom: '2rem', lineHeight: 1.6 }}>
        A hands-on 7-lesson curriculum. For each lesson:<br />
        1. Read the <code>LESSON.md</code> file in the lesson folder for the concept explanation.<br />
        2. Open the source files and complete the <code>// TODO</code> items.<br />
        3. See the result update live in the browser.
      </p>
      <div style={{ display: 'grid', gap: '0.75rem' }}>
        {lessons.map(l => (
          <NavLink key={l.path} to={l.path} style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'white',
              padding: '1rem 1.25rem',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
              borderLeft: '4px solid #764abc',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}>
              <strong style={{ color: '#764abc', minWidth: '130px' }}>{l.label}</strong>
              <span style={{ color: '#666', fontSize: '0.9rem' }}>{l.subtitle}</span>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <NavLink to="/" className="logo">Learn Redux</NavLink>
        {lessons.map(l => (
          <NavLink
            key={l.path}
            to={l.path}
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            <span className="nav-label">{l.label}</span>
            <span className="nav-subtitle">{l.subtitle}</span>
          </NavLink>
        ))}
      </aside>
      <main className="content">
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/lesson1" element={<Lesson1 />} />
          <Route path="/lesson2" element={<Lesson2 />} />
          <Route path="/lesson3" element={<Lesson3 />} />
          <Route path="/lesson4" element={<Lesson4 />} />
          <Route path="/lesson5" element={<Lesson5 />} />
          <Route path="/lesson6" element={<Lesson6 />} />
          <Route path="/lesson7" element={<Lesson7 />} />
        </Routes>
      </main>
    </div>
  )
}
