import React from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import "./Style.css"
import { div } from "framer-motion/client";



 const  submitItem  = () => {
    Swal.fire({
      title: "Submitted",
      text: "Item Report Added",
      icon: "success",
      confirmButtonColor: "#66b032",
       });


       return(
        <div>
             /* Lost & Found/*
        <motion.div whileHover={{ scale: 1.02 }}>
          <div className="bg-[#f0f9f0] p-6 rounded-3xl shadow-md">
            <h3 className="font-semibold text-lg mb-3 text-[#66b032]">
              Lost & Found
            </h3>
            <textarea
              className="w-full border rounded-xl p-3"
              placeholder="Report lost/found item..."
            />
            <button
              onClick={submitItem}
              className="mt-4 bg-[#66b032] text-white px-6 py-2 rounded-xl"
            >
              Submit Item
            </button>
          </div>
        </motion.div>
       
        </div>
       )
 };


 export default  submitItem ;

 