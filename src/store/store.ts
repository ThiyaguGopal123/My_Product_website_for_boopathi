import { configureStore } from "@reduxjs/toolkit";
import userSlice from './slices/AuthSlice'

export const store = configureStore({
    reducer: {
        userDetails: userSlice
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;