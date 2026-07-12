import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function AuthLayout({children,authentication=true}) {
    let authStatus = useSelector(state =>state.auth.status)
    let navigate = useNavigate()
    let [loader,setloader]=useState(true)
    useEffect(()=>{
        if(authentication && authStatus!=authentication){
            navigate("/login")
        }
        else if(!authentication && authStatus!=authentication){
            navigate("/")
        }
        setloader(false)
    },[authentication,authStatus,navigate])
    if(loader){
        return <p> {children} </p>
    }
    else{
        return null
    }
}

export default AuthLayout