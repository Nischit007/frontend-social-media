import React, { useState } from 'react'
import Sidebar from './component/layout/SideBar'
import Blogs from './pages/blogs/Blogs'
import Posts from './pages/posts/Posts'
import {menuItems} from "./data/menuItem.js"

const App = () => {
    const [selected,setSelected]=useState(1)

    function changeSelected(id){
      setSelected(id)
      console.log(id); 
    }

  return (
    <div className='flex'>
        <Sidebar  changeSelected={changeSelected} selected={selected} className="w-[30%]"/>
        {selected ==1 ?<Blogs /> :   <Posts className="w-[70%]"/>} 
       
      
    </div>
  )
}

export default App