import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import"./Style.css"
import Header from "./Header";
import Sidebar from "./sidebar";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Logout",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#0075a8",
      cancelButtonColor: "#66b032",
      confirmButtonText: "Yes, logout",
    }).then((result) => {
      if (result.isConfirmed) navigate("/");
    });
  };

  return (
    <>
    <div className="">
      <Header/>
<div className="f">
      <div className="side-bar">
        <Sidebar/>

         <div className="lo text-center mt-12">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="btn-green px-6 py-2 rounded-xl shadow-md"
        >
          Logout
        </motion.button>
      </div>
      </div>
    <div className="min-h-screen bg-white p-10">
      {/* <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-[#0075a8] mb-10 text-center"
      >
        Dashboard
      </motion.h1> */}

      <div className="grid md:grid-cols-2 gap-10">
        {/* Volunteer Card */}

        <div className="m">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#f0f9f0]  cursor-pointer "
          onClick={() => navigate("/volunteer")}
        >

          
          <div className="vd">
          <h2 className="v text-2xl font-semibold text-[#66b032] mb-4">
            Volunteer Registration
          </h2>
          <p className="vp">Register new volunteers quickly and efficiently.</p>
          </div>
        </motion.div>

        {/* Billing Card */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          // className="bg-[#f0f8ff] p-8 rounded-3xl shadow-xl cursor-pointer"
          onClick={() => navigate("/billing")}
        >
          <div className="bd">
          <h2 className="text-2xl font-semibold text-[#0075a8] mb-4">
            Billing 
          </h2>
          <p>Track billing issues.</p>
          </div>
        </motion.div>


 <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          // className="bg-[#f0f8ff] p-8 rounded-3xl shadow-xl cursor-pointer"
          onClick={() => navigate("/billing")}
        >
          <div className="fd">
          <h2 className="text-2xl font-semibold text-[#0075a8] mb-4">
            Lost/Found
          </h2>
          <p> Report lost or found items.</p>
          </div>
        </motion.div>
</div>

         </div> 
      </div>

     
    </div>
    </div>
  </>
  );
};

export default Dashboard;
