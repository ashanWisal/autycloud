import React from 'react'
import Testimnoials from '../testimonial';
import Avtar from "../../../public/home-images/avtar.png";
import AvtarTwo from "../../../public/home-images/avtar-2.png";
import AvtarThree from "../../../public/home-images/avtar-3.png";


const Unveil = () => {
  return (
    <div className=" pb-10 bg-[#F8F9FD] " id="testomonial">
          <div className="text-center pt-16">
            <div className="mt-2 text-7xl font-bold text-black">
              <span>
                Unveil the Companies <br /> embark On A Journey Of Growth <br />{" "}
                With RentFLY.
              </span>
            </div>
          </div>

          <div
            className="  lg:flex lg:space-x-6  mt-5 grid grid-cols-1 "
            id="testomonial"
          >
            <Testimnoials
              TestimnoialImage={Avtar}
              TestimnoialHeading="Justin Gills"
              TestimnoialSubHeading="@justin "
              TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
            />
            <Testimnoials
              TestimnoialImage={AvtarTwo}
              TestimnoialHeading="Margaret"
              TestimnoialSubHeading="@Margaret"
              TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
            />
            <Testimnoials
              TestimnoialImage={AvtarThree}
              TestimnoialHeading="Leon Edwards"
              TestimnoialSubHeading="@edwards "
              TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
            />
            <Testimnoials
              TestimnoialImage={AvtarTwo}
              TestimnoialHeading="Margaret"
              TestimnoialSubHeading="@Margaret"
              TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
            />
            <Testimnoials
              TestimnoialImage={AvtarThree}
              TestimnoialHeading="Leon Edwards"
              TestimnoialSubHeading="@edwards "
              TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
            />
          </div>
          <div
            className="  lg:flex lg:space-x-6 ml-6 mt-5 grid grid-cols-1 "
            id="testomonial"
          >
            <Testimnoials
              TestimnoialImage={Avtar}
              TestimnoialHeading="Justin Gills"
              TestimnoialSubHeading="@justin "
              TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
            />
            <Testimnoials
              TestimnoialImage={AvtarTwo}
              TestimnoialHeading="Margaret"
              TestimnoialSubHeading="@Margaret"
              TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
            />
            <Testimnoials
              TestimnoialImage={AvtarThree}
              TestimnoialHeading="Leon Edwards"
              TestimnoialSubHeading="@edwards "
              TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
            />
            <Testimnoials
              TestimnoialImage={AvtarTwo}
              TestimnoialHeading="Margaret"
              TestimnoialSubHeading="@Margaret"
              TestimonialComment="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
            />
            <Testimnoials
              TestimnoialImage={AvtarThree}
              TestimnoialHeading="Leon Edwards"
              TestimnoialSubHeading="@edwards "
              TestimonialComment="
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s...

               "
            />
          </div>
        </div>
  )
}

export default Unveil
