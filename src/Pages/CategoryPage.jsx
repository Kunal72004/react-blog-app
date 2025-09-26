import React from 'react'
import Nav from '../Components/Nav'
import { useLocation, useNavigate } from 'react-router-dom';
import Blog from '../Components/Blog';
import Footer from '../Components/Footer';

const CategoryPage = () => {
  const navigation = useNavigate();
  const location = useLocation();
  const category = location.pathname.split("/").at(-1);
  return (
    <div>
      <Nav/>
      <div>
        <button onClick={()=>navigation(-1)}>Back</button>
        <h2>Blogs on <span>{category}</span></h2>
      </div>
      <Blog/>
      <Footer/>
    </div>
  )
}

export default CategoryPage