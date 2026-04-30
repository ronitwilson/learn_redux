import { createSlice } from '@reduxjs/toolkit'

// TODO 1: Implement the setFilter reducer inside the reducers object below.
//   It should set state.status = action.payload  (Immer mutation syntax — just assign)
//
// TODO 2: The export line at the bottom is already written.
//   Once you add setFilter to reducers, it will be auto-generated and exported.

const filtersSlice = createSlice({
  name: 'filters',
  initialState: { status: 'all' },
  reducers: {
    // TODO 1: Make the filter buttons work by implementing this reducer body.
    // Right now it does nothing — add: state.status = action.payload
    // With Immer, an empty function safely returns current state (no crash).
    setFilter(state, action) {
      // TODO 1: state.status = action.payload
    },
  },
})

// createSlice auto-generates action creators for every key in `reducers`.
// The action type string will be: 'filters/setFilter'
export const { setFilter } = filtersSlice.actions
export default filtersSlice.reducer
