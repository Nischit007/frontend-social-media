import { useContext } from "react";
import BlogContext from "../../hook/BlogContext";

const Blogs = () => {
                        const colors = [
                    "bg-blue-100 text-blue-700",
                    "bg-green-100 text-green-700",
                    "bg-purple-100 text-purple-700",
                    "bg-amber-100 text-amber-700",
                    "bg-rose-100 text-rose-700",
                    "bg-indigo-100 text-indigo-700"
                  ];

                  const { blogData } = useContext(BlogContext);
    
                  console.log(blogData);
                  
  return (

     <div className="bg-gray-100 min-h-screen">

    <div className="max-w-7xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-center mb-10">
            Latest Blogs
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {
            blogData?.map((item,index)=>{
                return(
            <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

                <div className="p-6">

                    <h2 className="text-2xl font-bold text-gray-800 mb-3">
                        {item.title}
                    </h2>

                    <p className="text-gray-600 leading-relaxed mb-6">
                         {item.description}
                    </p>
                    {
                      item.hashtag.map((i,ind)=>{
                        return (
                     <div key={ind} className="flex flex-wrap gap-2">
                        <span className={`${colors[ind % colors.length]} px-3 py-1 rounded-full text-sm font-medium`}>
                           {i}
                        </span>

                    </div>

                        )
                      })
                    }
         
                </div>

            </div>
                )
            })
       
          }
        </div>

    </div>

    </div>
 
    
  )
}

export default Blogs