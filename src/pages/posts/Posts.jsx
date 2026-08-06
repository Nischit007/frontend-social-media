import React, { useContext, useState } from "react";
import BlogContext from "../../hook/BlogContext";

const Posts = () => {

  const [form, setForm] = useState({
    title: "",
    description: "",
    hashtag: [],
  });

  const { getPostData } = useContext(BlogContext);


  function handleChange(e) {
    const { name, value } = e.target;

    let finalValue;

    if (name === "hashtag") {
      finalValue = value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    } else {
      finalValue = value;
    }

    setForm({
      ...form,
      [name]: finalValue,
    });
  }


  function handleSubmit(e) {
    e.preventDefault();


    // Get logged-in user details
    const userId = localStorage.getItem("userId");
    const username = localStorage.getItem("username");


    const newPost = {
      id: Date.now(), // unique blog id

      title: form.title,
      description: form.description,
      hashtag: form.hashtag,
      userId: Number(userId),
      username: username,
    };


    getPostData(newPost);


    // reset form
    setForm({
      title: "",
      description: "",
      hashtag: [],
    });
  }


  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center w-full">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">

        <h2 className="text-2xl font-bold text-center mb-6">
          Create Post
        </h2>


        <form
          className="space-y-5"
          onSubmit={handleSubmit}
        >

          <div>
            <label className="block text-sm font-medium mb-2">
              Title
            </label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter title"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>


          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              placeholder="Enter description"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>


          <div>
            <label className="block text-sm font-medium mb-2">
              Hashtag
            </label>

            <input
              type="text"
              name="hashtag"
              value={form.hashtag.join(",")}
              onChange={handleChange}
              placeholder="react,node,tailwind"
              className="w-full px-4 py-2 border rounded-lg"
            />

          </div>


          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Submit
          </button>


        </form>

      </div>

    </div>
  );
};

export default Posts;