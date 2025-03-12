import React from 'react'
import ArticlesDetails from "../../../components/landing-page/ArticlesDetails/Page"
import Navbar from '@/components/landing-page/navbar'
import Footer from '@/components/landing-page/footer'

const page = () => {
  return (
    <div >
      <div className='backgound-img relative  md:h-[200px]'>

       <Navbar />
      </div>
     <div className=''>
     <ArticlesDetails/>
      
     </div>
      <Footer/>
    </div>
  )
}

export default page
