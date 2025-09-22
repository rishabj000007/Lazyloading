import { createSlice, nanoid } from '@reduxjs/toolkit'


const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    list: []
  },
  reducers: {
    increment: (state,action) => {
      const count=state.list.find(c=>c.id==action.payload)
      if(count)
      {
        count.value+=1;
      }
    },
    decrement: (state,action) => {
      const count=state.list.find(c=>c.id==action.payload)
      if(count)
      {
        count.value-=1;
      }
    },
    addcounter: (state, action) => {
      state.list.push({
        id:nanoid(),
        value:0
      })
    }
  }
})

export const { increment, decrement, addcounter } = counterSlice.actions
export default counterSlice.reducer
