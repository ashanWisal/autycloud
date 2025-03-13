import Footer from '@/components/landing-page/footer'
import Navbar from '@/components/landing-page/navbar'
import ArticlesDetails from "../../../components/landing-page/ArticlesDetails/Page"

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
