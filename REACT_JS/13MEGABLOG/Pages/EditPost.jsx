import React, { useEffect } from 'react'
import service from '../appwrite/conf/config'
import { useNavigate, useParams } from 'react-router-dom'
import Container from '../components/Header/Container'
import Postform from '../src/Postform'

function EditPost() {
    let {slug} = useParams()
    let navigate = useNavigate()
    let[post,setpost]= useEffect()
    useEffect(()=>{
        if (slug){
            service.GetPost(slug).then((post)=>{
                if(post){
                    setpost(post)
                }
            })
        }
        else{
            navigate("/")
        }
        
    },[slug,navigate])
   if(post){
        return (
            <Container>
                <div>
                    <Postform post={post} />
                </div>
            </Container>
            
        )
   } 
   else{
    return null
   }
  
}

export default EditPost