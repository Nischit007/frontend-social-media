import { LogIn } from "lucide-react";
import React, { useRef, useState } from "react";

const Posts = () => {

     let titleRef=useRef(null);
      let descriptionRef=useRef(null);
       let hashtagRef=useRef(null);


    function handleSubmit(e){
            e.preventDefault(); 
       let  form={
        title:titleRef.current.value,
        description:descriptionRef.current.value,
        hashtag:hashtagRef.current.value.split(",")
    }
    console.log(form);
    
            
    }



  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center w-[100vh]">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg  w-[100vh]">
        <h2 className="text-2xl font-bold text-center mb-6">Create Post</h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              for="title"
              classnameName="block text-sm font-medium text-gray-700 mb-2"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
            
              ref={titleRef}
              placeholder="Enter title"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              for="description"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
        
                ref={descriptionRef}
              rows="5"
              placeholder="Enter description"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <div>
            <label
              for="hashtag"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Hashtag
            </label>
            <input
              type="text"
              id="hashtag"
         
              ref={hashtagRef}
              placeholder="#tailwind #html #webdev (Use comma to seperate)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Posts;
