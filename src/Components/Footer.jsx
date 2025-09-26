import React, { useContext } from 'react'
import { AppContext } from '../Context/AppContextProvider'

const Footer = () => {
  const {page,totalPage,handlePageChange} = useContext(AppContext)
  return (
    <div className='w-full  text-center border shadow-2xl  bg-white pb-8 pt-2  fixed bottom-0 flex justify-evenly'>
      
      <div className='flex gap-3'>
          {page>1 && <button className='border px-4 py-1 border-black rounded-md bg-red' onClick={()=>handlePageChange(page-1)}>Previous</button> }
          {page<totalPage && <button className='border px-4 py-1 border-black rounded-md bg-red' onClick={()=>handlePageChange(page+1)}>Next</button>}
         
      </div>
       <p className=''>Page {page} of {totalPage}</p>
    </div>
    
  )
}

export default Footer