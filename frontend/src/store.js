
import { configureStore } from "@reduxjs/toolkit";
import authReducer from './slices/userSlice';
import counterReducer from './slices/counterSlice'
import AdminReducer from './slices/adminSlice'

const store = configureStore({
    reducer: {
        user: authReducer,
        counter: counterReducer,
        admin: AdminReducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
    devTools: true
})


export default store;