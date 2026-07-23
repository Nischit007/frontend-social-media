import BlogContext from "./BlogContext"
import { blogDatas } from "./../data/blogData"
import { useState } from "react"
const BlogProvider = ({children}) => {
    const [blogData,setBlogData]=useState(blogDatas)

    function getPostData(data){
      setBlogData([...blogData,data])
    }


     const [selected,setSelected]=useState(1)

    function changeSelected(id){
      setSelected(id)
      console.log(id); 
    }



  return (
        <BlogContext.Provider value={{blogData,getPostData,selected,changeSelected}}>
        {children}
        </BlogContext.Provider>
    )
}

export default BlogProvider