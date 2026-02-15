import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Style.css"
import Header from "./Header";


const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      Swal.fire({
        title: "Success",
        text: "Logged in Successfully",
        icon: "success",
        confirmButtonColor: "#0075a8",
      }).then(() => navigate("/dashboard"));
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
        confirmButtonColor: "#0075a8",
      });
    }
  };

  return (
    <div>

      <Header/>
    <div className="log min-h-screen flex flex-col justify-center items-center bg-white p-10">
      <h1 className="l text-3xl font-bold text-[] mb-8">Login</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border rounded-xl p-3 mb-3"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border rounded-xl p-3 mb-3"
      />
      <button
        onClick={handleLogin}
        className="btnd "
      >
        Login
      </button>
      <p className="sign mt-4">
        Don't have an account?{" "}
        <span
          className="text-[#66b032] cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Signup
        </span>
      </p>
    </div>
    </div>
  );
};

export default LoginPage;
