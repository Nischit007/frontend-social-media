import React, { useState } from 'react'
import Sidebar from './component/layout/SideBar'
import Blogs from './pages/blogs/Blogs'
import PostsUsingrRef from './pages/posts/PostUsingrRef.jsx'
import {menuItems} from "./data/menuItem.js"
import Post from './pages/posts/Posts.jsx'

import { Routes, Route, Navigate } from "react-router-dom";
import BlogProvider from './hook/BlogProvider.jsx'

const App = () => {
    const [selected,setSelected]=useState(1)

    function changeSelected(id){
      setSelected(id)
      console.log(id); 
    }



  return (
  
    <div className='flex'>
        <Sidebar  changeSelected={changeSelected} selected={selected} className="w-[30%]"/>
        <Routes>
           <Route path="/" element={<Navigate to="/blogs" replace />} />
          <Route path="/blogs" element={<Blogs  />} />
          <Route path="/posts" element={<Post  />} />
        </Routes>
        {/* {selected ==1 ?<Blogs blogData={blogData} /> :   <Post getPostData={getPostData} className="w-[70%]"/>}  */} 
    </div>

  )
}

export default App