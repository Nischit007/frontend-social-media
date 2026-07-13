import React, { useState } from 'react'
import Sidebar from './component/layout/SideBar'
import Blogs from './pages/blogs/Blogs'

const App = () => {
    const haha="hahaha"
    const [hehe,setHehe] = useState("nisil");

    function handleData(hehee){
        console.log(hehe);
        setHehe("neetttaaaa")
        console.log(hehe);  
    }   

  return (
    <div className='flex'>
        {/* <Sidebar/> */}
        <Blogs handleData={handleData} haha={haha}/>
    </div>
  )
}

export default App