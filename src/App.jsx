import { Routes, Route, Navigate } from "react-router-dom";

import Blogs from "./pages/blogs/Blogs";
import Post from "./pages/posts/Posts";
import Auth from "./pages/auth/Auth";

import Layout from "./Layout";
import ProtectedRoute from "./ProtectedRoute";

const App = () => {
  return (
    <Routes>

      {/* Public Route */}

      <Route path="/auth" element={<Auth />} />

      {/* Protected Routes */}

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/blogs" replace />} />

        <Route path="/blogs" element={<Blogs />} />

        <Route path="/posts" element={<Post />} />
      </Route>

      <Route path="*" element={<Navigate to="/blogs" replace />} />

    </Routes>
  );
};

export default App;