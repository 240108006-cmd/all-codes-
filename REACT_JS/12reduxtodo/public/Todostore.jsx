import {configureStore} from "@reduxjs/toolkit"
import todoReducer from "./Todoslice"
export let Todostore = configureStore({
    reducer: todoReducer
})