import BlogContext from "./BlogContext";
import { blogDatas } from "./../data/blogData";
import { useState } from "react";

const BlogProvider = ({ children }) => {
  const [blogData, setBlogData] = useState(blogDatas);

  const [isModalOpen, setIsModalOpen] = useState(false);
      const [selected,setSelected]=useState(1)

    function changeSelected(id){
      setSelected(id)
      console.log(id); 
    }


  const [form, setForm] = useState({
    id: null,
    title: "",
    description: "",
    hashtag: [],
  });

  function getPostData(data) {
    setBlogData([...blogData, data]);
  }

function handleEdit(blog) {

  const currentUserId =
    Number(localStorage.getItem("userId"));


  if(blog.userId !== currentUserId){
    alert("You cannot edit this blog");
    return;
  }


  setForm({
    id: blog.id,
    title: blog.title,
    description: blog.description,
    hashtag: blog.hashtag,
  });


  setIsModalOpen(true);
}

  function updateBlog() {
    setBlogData((prev) =>
      prev.map((item) =>
        item.id === form.id
          ? {
              ...item,
              title: form.title,
              description: form.description,
              hashtag: form.hashtag,
            }
          : item
      )
    );

    setIsModalOpen(false);
  }

function handleDelete(id) {

  const currentUserId =
    Number(localStorage.getItem("userId"));


  const blog = blogData.find(
    item => item.id === id
  );


  if(blog.userId !== currentUserId){
    alert("You cannot delete this blog");
    return;
  }



  setBlogData((prev)=>
    prev.filter(
      item=>item.id !== id
    )
  );
}

  return (
    <BlogContext.Provider
      value={{
        blogData,
        selected,
        changeSelected,
        getPostData,
        handleEdit,
        handleDelete,
        updateBlog,
        form,
        setForm,
        isModalOpen,
        setIsModalOpen,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};

export default BlogProvider;