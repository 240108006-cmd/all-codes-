import { useState } from 'react'
import './App.css'
import authService from '../appwrite/conf/Authentication_service'
import { useDispatch } from 'react-redux'
import { Outlet } from 'react-router-dom'
function App(){
      let [loading,setloading]=useState(true)
      let dispatch = useDispatch()
      useEffect(() => {
        authService.getCurrentUser()
        .then((userdata)=>{
          if(userdata){
            dispatch(login({userdata}))
          }
          else{
            dispatch(logout())
          }
        })
        .finally(()=>{
          setloading(false)
        })
      }, [])

      if(loading){
        return (
        <>
            <Header/> 
            <Outlet />
            <Footer />
        </> )
      }
      else{
        return null
      }
      
}

export default App
