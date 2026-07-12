import {configureStore} from "@reduxjs/toolkit"
import authReducer from "./Todoslice"
export let Todostore = configureStore({
    reducer: authReducer
})