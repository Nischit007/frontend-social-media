import { useState } from "react";

const CommentSection = ({ blogId }) => {
  const [comment, setComment] = useState("");

  const [comments, setComments] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [editText, setEditText] = useState("");

  const currentUserId = Number(localStorage.getItem("userId"));

  const currentUsername = localStorage.getItem("username");

  const addComment = () => {
    if (!comment.trim()) return;

    const newComment = {
      id: Date.now(),
      blogId,

      userId: currentUserId,
      username: currentUsername,

      text: comment,
    };

    setComments((prev) => [...prev, newComment]);

    setComment("");
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  const saveEdit = (id) => {
    setComments((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              text: editText,
            }
          : item,
      ),
    );

    setEditingId(null);
    setEditText("");
  };

  const deleteComment = (id) => {
    setComments((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="border-t pt-6 mt-5">
      <h3 className="text-2xl font-bold mb-5">Comments</h3>

      {/* Add Comment */}

      <div className="flex gap-3 mb-8">
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="
            flex-1
            border
            rounded-xl
            px-4
            py-3
            focus:ring-2
            focus:ring-blue-400
            outline-none
          "
        />

        <button
          onClick={addComment}
          className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-6
          rounded-xl
          font-semibold
          "
        >
          Add
        </button>
      </div>

      {/* Comments List */}

      <div className="space-y-5">
        {comments.map((item) => (
          <div
            key={item.id}
            className="
              bg-white
              border
              rounded-2xl
              shadow-sm
              p-5
              "
          >
            {/* User */}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="
                    w-10
                    h-10
                    rounded-full
                    bg-gradient-to-r
                    from-blue-500
                    to-purple-500
                    text-white
                    flex
                    items-center
                    justify-center
                    font-bold
                    text-lg
                    "
                >
                  {item.username?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <p className="font-semibold text-gray-800">{item.username}</p>

                  <p className="text-xs text-gray-400">
                    User ID: {item.userId}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}

              {item.userId === currentUserId && (
                <div className="flex gap-3">
                  {editingId === item.id ? (
                    <button
                      onClick={() => saveEdit(item.id)}
                      className="
                        text-green-600
                        font-semibold
                        "
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEdit(item)}
                      className="
                        text-blue-600
                        font-semibold
                        "
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => deleteComment(item.id)}
                    className="
                      text-red-600
                      font-semibold
                      "
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>

            {/* Comment Body */}

            <div className="mt-4">
              {editingId === item.id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="
                    w-full
                    border
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                    focus:ring-2
                    focus:ring-blue-400
                    "
                />
              ) : (
                <p
                  className="
                    text-gray-700
                    leading-relaxed
                  "
                >
                  {item.text}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
