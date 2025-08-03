import React from "react";
import { Poppins } from "next/font/google";
import { MdOutlineFileDownloadDone } from "react-icons/md";


const poppinsFonts = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

const features = [
  {
    text: "Connect with pre-vetted advertising professionals",
  },
  {
    text: "View real-time performance data and scorecards",
  },
  {
    text: "Secure milestone-based payment system",
  },
  {
    text: "Access to certified Meta and Google Ads experts",
  },
];

const Text = () => {
  return (
    <section className={`${poppinsFonts.className} p-2 sm:p-4 pt-10  text-white`}>
      <div>
        <h1 className="font-semibold text-lg">Key Features</h1>
      </div>
      <div className="mt-8 space-y-2 sm:grid sm:grid-cols-2">
        {features.map((f, i) => (
          <div key={i} className="flex gap-x-3.5 py-2 sm:py-1 lg:py-0">
            <div className="flex-shrink-0 ">
              <MdOutlineFileDownloadDone className="text-2xl bg-gradient-to-r from-[#077A85] to-[#035F85] rounded-2xl   " />
            </div>
            <h2 className="text-sm">{f.text}</h2>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Text;
