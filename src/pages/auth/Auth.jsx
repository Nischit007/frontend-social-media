import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { userItems } from "../../data/userItem";

const Auth = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Initialize localStorage with dummy users
  useEffect(() => {
    const users = localStorage.getItem("users");

    if (!users) {
      localStorage.setItem("users", JSON.stringify(userItems));
    }
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // LOGIN
      const user = users.find(
        (u) =>
          u.email === form.email &&
          u.password === form.password
      );

      if (!user) {
        alert("Invalid Email or Password");
        return;
      }

      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userId", user.id);
      localStorage.setItem("username", user.username);

      navigate("/blogs");
    } else {
      // REGISTER

      if (
        !form.name ||
        !form.email ||
        !form.password ||
        !form.confirmPassword
      ) {
        alert("Fill all fields");
        return;
      }

      if (form.password !== form.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      const alreadyExist = users.find(
        (u) => u.email === form.email
      );

      if (alreadyExist) {
        alert("Email already exists");
        return;
      }

      const newUser = {
        id: Date.now(),
        email: form.email,
        password: form.password,
        username: form.name,
      };

      users.push(newUser);

      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );

      alert("Registration Successful");

      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setIsLogin(true);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[420px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Register"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {!isLogin && (
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border w-full p-3 rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="border w-full p-3 rounded-lg"
          />

          {!isLogin && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg"
            />
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="mt-5 text-blue-600 w-full hover:underline"
        >
          {isLogin
            ? "Create Account"
            : "Already have an account?"}
        </button>

      </div>
    </div>
  );
};

export default Auth;