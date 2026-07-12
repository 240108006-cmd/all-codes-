import { configureStore } from "@reduxjs/toolkit";
import {authReducer} from './Authslice';
export let authStore = configureStore({
    reducer : authReducer
})