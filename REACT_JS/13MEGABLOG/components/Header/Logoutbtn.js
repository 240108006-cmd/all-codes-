import React from 'react'
import { authSlice, Logout } from '../../redux/authslice'
import authService from '../../appwrite/conf/Authentication_service'
import { useDispatch } from 'react-redux'

function Logoutbtn() {
  let dispatch = useDispatch()
  return (
    <button onClick={()=>{
        authService.Logout().then(
            ()=>{
                dispatch(Logout())
            }
        )
    }}> 
        logout
    </button>
  )
}

export default Logoutbtn