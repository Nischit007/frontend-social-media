import { useContext } from "react";
import BlogContext from "../../hook/BlogContext";

const EditModal = () => {
  const {
    isModalOpen,
    setIsModalOpen,
    form,
    setForm,
    updateBlog,
  } = useContext(BlogContext);

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white rounded-xl w-[600px] p-8">

        <h2 className="text-3xl font-bold mb-6">
          Edit Blog
        </h2>

        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
          className="border w-full p-3 rounded-lg mb-5"
        />

        <textarea
          rows={5}
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
          className="border w-full p-3 rounded-lg mb-5"
        />

        <input
          type="text"
          placeholder="react,node,express"
          value={form.hashtag.join(",")}
          onChange={(e) =>
            setForm({
              ...form,
              hashtag: e.target.value
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
            })
          }
          className="border w-full p-3 rounded-lg mb-8"
        />

        <div className="flex justify-end gap-4">
          <button
            onClick={() => setIsModalOpen(false)}
            className="bg-gray-300 px-5 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={updateBlog}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;