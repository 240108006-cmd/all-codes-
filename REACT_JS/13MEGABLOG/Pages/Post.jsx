import React, { useState } from 'react'
import service from '../appwrite/conf/config'
import { useNavigate, useParams } from 'react-router-dom'
import Container from '../components/Header/Container'
import parse from "html-react-parser"
function Post() {
  let {slug} = useParams()
  let [post,setpost]= useState(null)
  let navigate = useNavigate()
  let isAuthor = post && userData ? post.userID === userData.$id : false 
  useEffect(()=>{
    if(slug){
        service.GetPost(slug).then((post)=>{
            if(post){
                setpost(post)
            }
            else{
                navigate("/")
            }
            
        })
    }
    else{
        navigate('/')
    }
    
  },[slug,navigate])
  function deletePost(){

  }
  return (
    <div>
        <Container>
            <div>
                <img src={service.GetFilePreview(post.FEATUREDIMAGE)}
                    alt = {post.title} />
                
                {isAuthor && (
                    <div>
                        <button onClick={navigate(`/edit-post/${post.$id}`)}> EDIT </button>
                        <button onClick={deletePost}> DELETE </button>
                    </div>
                )}
                
            </div>
            <div>
                <h1> {post.title} </h1>
            </div>
            <div>
                {parse(post.content)}
            </div>
        </Container>
    </div>
    
    
  )
}

export default Post