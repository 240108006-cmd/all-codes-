import "../Css/Github.css"
import { useState,useEffect} from "react"
import image1 from "./image1.png"
import { useParams } from "react-router-dom"
function Github() {
      let[data,setdata]= useState({})
      let {userid} = useParams()
      useEffect(()=>{
        fetch(`https://api.github.com/users/${userid}`)
        .then(function(response){
          return (response.json())
        })
        .then(function(resp){
          setdata(resp)
        })
      },[userid])
      return(
        <>
          <div className="github">
            <img src={image1} height={300} />
            <h1>Github Followers for User {userid} are {data.followers} </h1>
          </div>
            
        </>
      )
    }
export default Github