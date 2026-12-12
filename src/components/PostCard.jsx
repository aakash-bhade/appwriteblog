import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredimage}) {
    
  return (
    <Link to={`/post/${$id}`} className='post-card'>
        <div className='post-card-image-frame'>
            <img src={appwriteService.getFilePreview(featuredimage)} alt={title}
              className='post-card-image' loading='lazy' />
        </div>
        <h2 className='post-card-title'>{title}</h2>
    </Link>
  )
}


export default PostCard
