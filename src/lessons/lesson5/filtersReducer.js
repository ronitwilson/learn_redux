// TODO 1: Import SET_FILTER from './actions.js'

const initialState = {
  status: 'all',  // one of: 'all' | 'active' | 'completed'
}

// filtersReducer manages ONLY the filters slice of state.
// It never sees state.todos — combineReducers in store.js keeps them separate.
//
// Key insight: every reducer is called on EVERY dispatch.
// When ADD_TODO is dispatched, filtersReducer receives it too — it just hits
// the default case and returns state unchanged.

export function filtersReducer(state = initialState, action) {
  switch (action.type) {

    // TODO 2: Handle SET_FILTER
    //   action.payload is the new status string ('all' | 'active' | 'completed').
    //   Return new state with status updated:
    //     return { ...state, status: action.payload }

    // TODO 3: Replace this with the real default case once you've added TODO 2.
    //   The real default must be: default: return state
    default:
      return state  // placeholder — keeps the app from crashing until TODO 2 is done

  }
}
