import React, {useState, useEffect} from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config";

function AllPosts() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteService.getPosts([]).then((result) => {
            if (result) setPosts(result.documents)
        })
    }, [])
  return (
    <div className='w-full py-8'>
        <Container>
            <div className='posts-grid'>
                {posts.map((post) => (
                    <div key={post.$id} className='posts-grid-item'>
                        <PostCard {...post} />
                    </div>
                ))}
            </div>
            </Container>
    </div>
  )
}

export default AllPosts
