import React from "react";
import { useState } from "react";
const Login = ({ handleLogin }) => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setemail("");
    setpassword("");
  };
  return (
    <div className="flex h-screen w-screen justify-center items-center ">
      <div className="border-2 border-emerald-300 px-4 py-8 rounded-xl ">
        <form
          onSubmit={(e) => handleSubmit(e)}
          action=""
          className="flex flex-col items-center justify-center"
        >
          <input
            required
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className="text-xl border-2 border-emerald-600 rounded-full text-black outline-none px-3 py-2 bg-transparent "
            type="email"
            placeholder="Enter your email"
          />
          <input
            required
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className="text-xl border-2 border-emerald-600 rounded-full text-black outline-none px-3 py-2 bg-transparent mt-4"
            type="password"
            placeholder="Enter your password"
          />

          <button
            className="rounded-full text-black outline-none px-3 py-2 background-transparent mt-4 bg-emerald-500"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
