import BlogContext from "./BlogContext"
import { blogDatas } from "./../data/blogData"
import { useState } from "react"
const BlogProvider = ({children}) => {
    const [blogData,setBlogData]=useState(blogDatas)

    function getPostData(data){
      setBlogData([...blogData,data])
    }


  return (
        <BlogContext.Provider value={{blogData,getPostData}}>
        {{children}}
        </BlogContext.Provider>
    )
}

export default BlogProvider