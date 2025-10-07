

import { createSlice } from '@reduxjs/toolkit'









const initialState = {
 credits:  localStorage.getItem("credits")  ||    ""}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {


Credits: (state, action) => {
 const create=action.payload;
  state.credits= action.payload;
 localStorage.setItem("credits",create)
    },

  },
})


export const { Credits} = counterSlice.actions

export const counter= counterSlice.reducer

