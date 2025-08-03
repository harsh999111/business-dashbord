import React from "react";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { Poppins } from "next/font/google";
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdOutlineAttachMoney } from "react-icons/md";

const poppinsFonts = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

const cards = [
  {
    title: "Active Projects",
    value: "1,352",
    change: "+12.5%",
    Icon: LuBriefcaseBusiness,
  },
  {
    title: "Earning",
    value: "$1,352",
    change: "+12.5%",
    Icon: MdOutlineAttachMoney,
  },
  {
    title: "Average ROAS",
    value: "1,352",
    change: "+12.5%",
    Icon: FaArrowTrendUp,
  },
];

const Active = () => {
  return (
    <section className="sm:p-5  2xl:p-8 sm:px-10 grid grid-cols-1 gap-y-8 p-4 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3 sm:gap-x-10  ">
      {cards.map((card, idx) => {
        const IconComponent = card.Icon;
        const isMiddle = idx === 1;
        return (
          <div
            key={idx}
            className={`${poppinsFonts.className} border px-4 py-3 sm:py-7 border-gray-900 rounded-2xl flex flex-col gap-y-1 bg-white `}
          >
            <div className="sm:flex-row sm:gap-x-4 flex flex-col gap-y-1 ">
              <div className="flex items-center">
                <div className="text-white bg-gradient-to-r from-[#077C85] to-[#025B85] p-3 sm:p-4 px-4 rounded-xl inline-flex items-center justify-center">
                  <IconComponent className="text-xl" />
                </div>
              </div>
              <div className="sm:flex sm:flex-col ">
                <div className="flex gap-x-6 ">
                  <h1 className="text-2xl font-bold">{card.value}</h1>
                  <h2
                    className={`text-xs rounded-xl px-1 grid items-center ${
                      isMiddle
                        ? "bg-red-100 text-red-800"
                        : "bg-[#45B369] text-green-900"
                    }`}
                  >
                    {card.change}
                  </h2>
                </div>
                <div className="text-sm pt-1">{card.title}</div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default Active;
