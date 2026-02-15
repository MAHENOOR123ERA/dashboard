import React from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import "./Style.css"
import Header from "./Header";

const VolunteerPage = () => {
  const submitVolunteer = () => {
    Swal.fire({
      title: "Registered",
      text: "Volunteer Successfully Registered",
      icon: "success",
      confirmButtonColor: "#66b032",
    });
  };

  return (
    <div className="H">
      <Header/>
    <div className="min-h-screen bg-white p-10   lr">


        <div className="left">

            <img className="img" src="images.jpg" alt="volenteer" />
          </div>

      <div className="right">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className=" text-3x7 font-bold text-[#66b032] mb-8 mx-5"
      >
        Volunteer Registration
      </motion.h2>
      

      <motion.div whileHover={{ scale: 1.02 }} className="vo  ">
      
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border rounded-xl p-3 mb-3"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-xl p-3 mb-3"
          />
          <input
            type="text"
            placeholder="Phone"
            className="w-full border rounded-xl p-3 mb-3"
          />
        
          </motion.div>
          
          <button
            onClick={submitVolunteer}
            className="btnv mt-4  px-6 py-2 rounded-xl"
          >
            Register
          </button>
          </div>

          {/* <div className="right">

            <img className="img" src="images.jpg" alt="volenteer" />
          </div> */}


        </div>
      </div>
    
    
  );
};

export default VolunteerPage;
