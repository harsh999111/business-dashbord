import React from 'react'
import Dashbord from './components/dashbords/dashbord'
import Active from './components/active/active'
import Text from './components/text/text'
import Business from './components/businessdashbord/business'

const Home = () => {
  return (
  <section className='bg-black  py-2  2xl:max-h-screen w-full 2xl:p-4 2xl:px-6 '>
  <Dashbord/>
  <Active/>
  <Business/>
  <Text/>
  </section>
  )
}

export default Home
