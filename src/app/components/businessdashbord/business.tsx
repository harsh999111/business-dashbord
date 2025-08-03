import React from 'react'
import BarLineChart from '../BarLineChart/BarLineChart'
import { Poppins } from 'next/font/google';


const poppinsFonts = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});


const Business = () => {
  return (
    <section className='px-10 py-2 '>
    <div className={`${poppinsFonts.className} h-full w-full p-4 py-5   border border-gray-800 rounded-xl bg-white `}>
      <div className='flex justify-between'>
        <h1 className='font-bold  text-base sm:text-xl'>Business Dashboard</h1>
        <h2 className='sm:text-sm text-xs '>MORE</h2>
      </div>
      <hr className='mt-2'/> 
      <BarLineChart />
    </div>
    </section>
  );
}

export default Business
