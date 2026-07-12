import { createSlice,nanoid } from "@reduxjs/toolkit";
let intialstate = {
    status: false,
    userData: null
}
export let authSlice = createSlice({
    name: "auth",
    initialstate,
    reducers:{
        Login : (state,action)=>{
            state.status = true
            state.userData = action.payload
        },
        Logout : (state,action)=>{
            state.status= false
            state.userData = null 
        }
    }
})
export let {Login,Logout} = authSlice.actions
export default authSlice.reducer