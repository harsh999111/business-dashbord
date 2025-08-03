import React from 'react'
import { LuBriefcaseBusiness } from "react-icons/lu";
import { Poppins } from 'next/font/google';

const poppinsFonts= Poppins({
  subsets:['latin'],
  weight:"500"
})

const Dashbord = () => {
  return (
    <div className="h-24 w-full p-2 md:p-4  ">
      <div className="p-4 md:px-6 flex gap-x-4 border border-gray-600 bg-white rounded-t-2xl">
        <div className="text-white bg-gradient-to-r from-[#077C85] to-[#025B85] p-2 rounded-xl">
          <LuBriefcaseBusiness className="text-4xl" />
        </div>
        <div className={`${poppinsFonts.className}`}>
          <h1 className="text-lg">Business Dashbord</h1>
          <h2 className="text-base">Command Centre</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashbord;
