

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    userInfo: localStorage.getItem('userInfo')
        ? JSON.parse(localStorage.getItem('userInfo'))
        : null,
    token: localStorage.getItem('token') ? localStorage.getItem('token') : null
}

const authSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.userInfo = action.payload;
            localStorage.setItem('userInfo', JSON.stringify(action.payload));
            localStorage.setItem('token', action.payload.token)
        },
        logout: (state) => {
            state.userInfo = null;
            state.token = null;
            localStorage.removeItem('userInfo');
            localStorage.removeItem('token');
        }
    }
})


// Export the actions
export const { setCredentials, logout } = authSlice.actions;

// Export the reducer as the default export
export default authSlice.reducer;