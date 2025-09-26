import React, { useContext,useState,useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { AppContext } from '../Context/AppContextProvider';
import Nav from '../Components/Nav';
import Blog from '../Components/Blog';
import Footer from '../Components/Footer';
import { baseUrl } from '../BaseUrl';
import Spiner from '../Components/Spiner';
import BlogDetails from '../Components/BlogDetails';

const BlogPage = () => {
  const newBaseUrl = "https://codehelp-apis.vercel.app/api/get-blogs?blogId="
  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const location = useLocation();
  const navigation = useNavigate();
  const {loading,setLoading} = useContext(AppContext);

  const blogId = location.pathname.split("/").at(-1);
  async function fetchRelatedBlogs() {
    setLoading(true);
    let url = `https://codehelp-apis.vercel.app/api/get-blogs?blogId=${blogId}`;
    try {
      const res = fetch(url);
      const data = res.json();
      console.log(data);

      setBlog(data.blog);
      setRelatedBlogs(data.relatedBlogs)
      
    } catch (error) {
       console.log("error in related blog data request");
            setBlog(null);
            setRelatedBlogs([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchRelatedBlogs();

  }, [location.pathname])
  

  return (
    <div>
      <Nav/>
      <div>
        <button onClick={()=>navigation(-1)}>Back</button>
      </div>
      {
        loading ? <Spiner/>:
        blog ? (
          <div>
            <BlogDetails post={blog}/>
            <h2>Related Blogs</h2>
            {
              relatedBlogs.map((post)=> (
                <div key={post.id}>
                  <BlogDetails post={post}/>
                </div>
              ))
            }
          </div>
        ): (<div><p>No blog is found</p></div>)
      }
    </div>
  )
}

export default BlogPage