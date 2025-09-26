import { createContext, useState } from "react";
import { baseUrl } from "../BaseUrl";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

function AppContextProvider({children}){
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalpage] = useState("");
    const [post, setPost] = useState([]);
    const navigate = useNavigate();
    
  
    async function blogData(page =1,tag=null,category) {
        setLoading(true);
        let url = `${baseUrl}?page=${page}`;
        if(tag){
            url += `${baseUrl}&tags=${tag}`
        }
        if(category){
            url += `${baseUrl}&category=${category}`
        }
        try {
           const result = await fetch(url);
           const data = await result.json();
           console.log(data);
           setPage(data.page);
           setPost(data.posts);
           setTotalpage(data.totalPages);
           
        } catch (error) {
            console.log("error in api request");
            setPage(1);
            setPost([]);
            setTotalpage("");
            
        }
        setLoading(false)
    }

    const handlePageChange = (page)=>{
        navigate({search : `?page=${page}`})
        setPage(page);

    }
    
    const value = {
        loading,
        setLoading,
        page,
        setPage,
        totalPage,
        setTotalpage,
        post,
        setPost,
        blogData,
        handlePageChange

    }
    return (
        <AppContext.Provider value={value}>{children}</AppContext.Provider>
    )


}
export default AppContextProvider;