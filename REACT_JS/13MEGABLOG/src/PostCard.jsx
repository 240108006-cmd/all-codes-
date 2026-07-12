import React from 'react'
import service, { Service } from '../appwrite/conf/config'
import { useNavigate } from 'react-router-dom'

function PostCard({$id,title,featuredimage}) {
    let navigate =useNavigate()
  return (
    <div onClick={navigate(`/post/${$id}`)}>
        <div>
            <img src={service.GetFilePreview(featuredimage)} alt = {title} />
        </div>

        <h1>{title}</h1>
    </div>
  )
}

export default PostCard