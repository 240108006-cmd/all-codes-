import React, { useEffect } from 'react'
import service from '../appwrite/conf/config'
import Container from '../components/Header/Container'
import PostCard from '../src/PostCard'

function AllPosts() {
    let [posts,setposts]=useState([])
    useEffect(()=>{
        service.GetPosts([]).then((posts)=>{
            if(posts){
                setposts(posts.documents)
            }
        })
    },[])
  return (
    <div>
        <Container>
            {posts.map((post)=>{
                <div key={post.$id}>
                    <PostCard {...post}/>
                </div>
            })}
        </Container>
    </div>
  )
}

export default AllPosts