import { legacy_createStore as createStore } from 'redux'
import { todosReducer } from './reducer.js'

const store = createStore(todosReducer)

export default store
