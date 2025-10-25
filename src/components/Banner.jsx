import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



// import required modules
import { Autoplay, Pagination, Navigation, Parallax } from "swiper/modules";
import homebg1 from '../assets/home-bg-1.jpg'
import homebg2 from '../assets/home-bg-2.jpg'
import homebg3 from '../assets/home-bg-3.jpg'
import homebg4 from '../assets/home-bg-4.jpg'



const Banner = () => {
    return (
         <div className='md:min-h-[600px] relative'>
         
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation, Parallax]}
          className="mySwiper"
        >
          
          <SwiperSlide>
            
                  <img className='h-full' src={homebg1} alt="" />
                  <div className='absolute top-5 md:top-20 left-18 md:left-20 '>
                      <h1 className='text-3xl md:text-6xl font-semibold text-white my-3'>Speak the World!</h1>
                      <h3 className='md:text-3xl text-white md:py-3'>Connect with native speakers and unlock <br /> new cultures through conversation</h3>
                  </div>
          </SwiperSlide>
          <SwiperSlide>
                  <img className='h-full' src={homebg2} alt="" />
                  <div className='absolute top-5 md:top-20 left-18 md:left-20 '>
                      <h1 className='text-3xl md:text-6xl font-semibold text-white my-3'>Learn Together, Grow Togetherd!</h1>
                      <h3 className='md:text-3xl text-white md:py-3'>GloveTalk pairs you with language partners <br /> who share your passion for learning.</h3>
                  </div>
          </SwiperSlide>
          <SwiperSlide>
              <img className='h-full' src={homebg3} alt="" />
              <div className='absolute top-5 md:top-20 left-18 md:left-20 '>
                      <h1 className='text-3xl md:text-6xl font-semibold text-white my-3'>From Hello to Fluency!</h1>
                      <h3 className='md:text-3xl text-white md:py-3'> Practice real-life dialogue and build <br /> confidence in your target language. </h3>
                  </div>
          </SwiperSlide>
          <SwiperSlide>
              <img className='h-full' src={homebg4} alt="" />
              <div className='absolute top-5 md:top-20 left-18 md:left-20 '>
                      <h1 className='text-3xl md:text-6xl font-semibold text-white my-3'>Global Voices, Local Friendships!</h1>
                      <h3 className='md:text-3xl text-white md:py-3'>
                          Meet people nearby or across the globe <br /> — language exchange made personal.
                      </h3>
                  </div>
          </SwiperSlide>
        </Swiper>
       
    </div>
    );
};

export default Banner;