import React, { useContext } from 'react'
import { AppContext } from '../Context/AppContextProvider'
import Spiner from './Spiner';
import BlogDetails from './BlogDetails';

const Blog = () => {
  const {loading,post} = useContext(AppContext);
  console.log(post);
  
  
  
  return (
    <div className='max-w-[500px] flex flex-col justify-center items-center m-auto pt-[75px] mb-[70px]'>
      {loading ? (<Spiner/>):(
        post.length === 0 ? (<h1>Page is not found</h1>): (
          post.map((p)=>{
            return  <BlogDetails key={p.id} post={p}/>
          })
        )
      )}
    </div>
  )
}

export default Blog

