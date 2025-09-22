import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../Features/Createcountslic'
const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
})
export default store