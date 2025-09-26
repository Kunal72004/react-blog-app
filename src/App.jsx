import React, { useContext, useEffect } from 'react'
import Nav from './Components/Nav'
import Blog from './Components/Blog'
import Footer from './Components/Footer'
import { AppContext } from './Context/AppContextProvider'
import { Route,  Routes, useLocation, useSearchParams } from 'react-router-dom'
import Home from './Pages/Home'
import BlogPage from './Pages/BlogPage'
import CategoryPage from './Pages/CategoryPage'
import TagPage from './Pages/TagPage'
const App = () => {
  const {blogData} = useContext(AppContext);
  
  const [searchParams,setSearchParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    const page = searchParams.get("page") ?? 1;

    if(location.pathname.includes("tags")){
      const tag = location.pathname.split("/").at(-1).replaceAll("-"," ");
      blogData(Number(page),tag);
    }else if(location.pathname.includes("categories")){
      const category = location.pathname.split("/").at(-1).replaceAll("-"," ");
      blogData(Number(page),null,category);
    }else{
      blogData(Number(page));
    }
   
  }, [location.pathname,location.search])
  
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/blog/:blogId' element={<BlogPage/>}/>
      <Route path='/categories/:category' element={<CategoryPage/>}/>
      <Route path='/tags/:tagId' element={<TagPage/>}/>
    </Routes>
  )
}

export default App