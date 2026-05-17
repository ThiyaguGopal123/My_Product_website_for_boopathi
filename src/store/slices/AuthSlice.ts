import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface initialState{
    userRole:string | null
}

const initialState:initialState = {
    userRole: null
}

const userSlice = createSlice({
    name: 'userAuthSlice',
    initialState: initialState,
    reducers: {
        setUser: (state, action: PayloadAction<string | null>) => {
            state.userRole = action.payload
        }
    },
})

export const {setUser} = userSlice.actions;
export default userSlice.reducer