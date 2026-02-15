import React from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import "./Style.css"
import  Header  from "./Header";
const BillingPage = () => {
  const submitBilling = () => {
    Swal.fire({
      title: "Submitted",
      text: "Billing Issue Submitted",
      icon: "success",
      confirmButtonColor: "#0075a8",
    });
  };

  return (
    <div className=" min-h-screen bg-white p-10">

<div>
  <Header/>
</div>
      
<div className="mainb">
 <div className="left">
<img className="img" src="billing.jpg" alt="billing" />
        </div>

      <div className="right">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-[#0075a8] mb-8"
      >
        Billing Tracker
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Billing Issues */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <div className="bg-[#f0f8ff] p-6 rounded-3xl shadow-md">
            <h3 className="font-semibold text-lg mb-3 text-[#0075a8]">
              Billing Issues
            </h3>
            <textarea
              className="w-full border rounded-xl p-3"
              placeholder="Describe billing issue..."
            />
            <div className="">
            <button
              onClick={submitBilling}
              className=" btnv "
            >
              Submit Issue
            </button>
            </div>
            </div>
        </motion.div>
        </div>
        </div>

       </div>

       
    </div>
  );
};

export default BillingPage;
