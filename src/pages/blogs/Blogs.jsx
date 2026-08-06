import { useContext } from "react";
import BlogContext from "../../hook/BlogContext";
import CommentSection from "./CommentSection";
import EditModal from "./EditModal";

const Blogs = () => {
  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-green-100 text-green-700",
    "bg-purple-100 text-purple-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-indigo-100 text-indigo-700",
  ];

  const { blogData, handleEdit, handleDelete } = useContext(BlogContext);

  const currentUserId = Number(localStorage.getItem("userId"));

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}

        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900">
            Latest Blogs
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Explore articles and ideas from our community
          </p>
        </div>

        {/* Blog Feed */}

        <div className="space-y-10">
          {blogData.map((item) => {
            const isOwner = item.userId === currentUserId;

            return (
              <article
                key={item.id}
                className="
                bg-white
                rounded-3xl
                shadow-md
                hover:shadow-2xl
                transition-all
                duration-300
                p-8
                "
              >
                {/* User Profile */}

                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div
                      className="
                      w-14
                      h-14
                      rounded-full
                      bg-gradient-to-r
                      from-blue-500
                      to-purple-600
                      text-white
                      flex
                      items-center
                      justify-center
                      text-2xl
                      font-bold
                      shadow-lg
                      "
                    >
                      {item.username?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-gray-800">
                        {item.username}
                      </h3>

                      <p className="text-sm text-gray-400">
                        Author ID: {item.userId}
                      </p>
                    </div>
                  </div>

                  {isOwner && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEdit(item)}
                        className="
                          px-4
                          py-2
                          rounded-xl
                          bg-blue-50
                          text-blue-600
                          font-semibold
                          hover:bg-blue-100
                          "
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="
                          px-4
                          py-2
                          rounded-xl
                          bg-red-50
                          text-red-600
                          font-semibold
                          hover:bg-red-100
                          "
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                {/* Blog Content */}

                <h2
                  className="
                  text-4xl
                  font-extrabold
                  text-gray-900
                  mb-5
                  leading-tight
                  "
                >
                  {item.title}
                </h2>

                <p
                  className="
                  text-gray-600
                  text-lg
                  leading-8
                  mb-7
                  "
                >
                  {item.description}
                </p>

                {/* Hashtags */}

                <div className="flex flex-wrap gap-3 mb-8">
                  {item.hashtag.map((tag, index) => (
                    <span
                      key={index}
                      className={`
                      ${colors[index % colors.length]}
                      px-4
                      py-2
                      rounded-full
                      text-sm
                      font-semibold
                      `}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Comments */}

                <CommentSection blogId={item.id} />
              </article>
            );
          })}
        </div>

        <EditModal />
      </div>
    </div>
  );
};

export default Blogs;
