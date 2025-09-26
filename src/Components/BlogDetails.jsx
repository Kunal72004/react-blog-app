import React from 'react'
import { NavLink } from 'react-router-dom'

const BlogDetails = ({post}) => {
  return (
    <div  className='mb-7 '>
      <NavLink to={`/blog/${post.id}`}>
        <span className='font-bold text-md mb-1'>{post.title}</span>
      </NavLink>
      <p className='text-[13px] italic'>
        By <span className='font-bold'>{post.author}</span>
         {" "} on {" "} 
        <NavLink to={`/categories/${post.category.replaceAll(" ","-")}`}>
         <span className='font-bold underline'>{post.category}</span> 
        </NavLink>
      </p>
      <p className='text-xs'>Posted on {post.date}</p>
      <p  className='mt-3 text-[14px]'>{post.content}</p>
      {post.tags.map((tag,index)=>(
        <NavLink to={`/tags/${tag.replaceAll(" ","-")}`} key={index}>
          <span className='text-blue-600 text-[11px] underline mr-2'>{`#${tag}`}</span>
        </NavLink>
      ))}
       

    </div>
  )
}

export default BlogDetails