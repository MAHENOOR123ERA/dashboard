import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Style.css"
import Header from "./Header"

const SignupPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Swal.fire({
        title: "Success",
        text: "Account Created",
        icon: "success",
        confirmButtonColor: "#66b032",
      }).then(() => navigate("/dashboard"));
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
        confirmButtonColor: "#66b032",
      });
    }
  };

  return (

    <div>

      <Header/>

    <div className=" log min-h-screen flex flex-col justify-center items-center bg-white p-10">
      <h1 className=" l text-3xl font-bold text-[#66b032] mb-8">Signup</h1>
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
        onClick={handleSignup}
        className="btnd "
      >
        Signup
      </button>
      <p className="sign mt-4">
        Already have an account?{" "}
        <span
          className="text-[#0075a8] cursor-pointer"
          onClick={() => navigate("/")}
        >
          Login
        </span>
      </p>
    </div>
    </div>
  );
};

export default SignupPage;
