import React, { useEffect, useState } from 'react'
import service from '../appwrite/conf/config'
import PostCard from '../src/PostCard'

function Home() {
    let [posts,setposts]=useState([])
    useEffect(()=>{
        service.GetPosts([]).then((posts)=>{
            if(posts){
                setposts(posts.documents)
            }
        })
    },[])
  if(post.length == 0){
    return (
        <Container>
            <div>
                <div>
                    <h1>
                        Login to read posts 
                    </h1>
                </div>
            </div>
        </Container>
    )
  }
  return (
    <Container>
        <div>
            {posts.map((post)=>{
                <div>
                    <PostCard {...post} />
                </div>
                
            })}
        </div>
    </Container>
    
  )
}

export default Home