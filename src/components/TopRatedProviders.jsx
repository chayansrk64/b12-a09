import React from 'react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';



// import required modules
import { FreeMode, Pagination } from 'swiper/modules';
import { FaStar } from 'react-icons/fa6';

const TopRatedProviders = () => {
    return (
        <div className='min-h-[450px] my-10'>
            <h3 className='text-2xl font-semibold my-10'>Top Rated Providers</h3>
            {/* slider */}
            <div>
        <Swiper
        // slidesPerView={3}
        spaceBetween={30}
        freeMode={true}
        pagination={{
          clickable: true,
        }}
        modules={[FreeMode, Pagination]}
        className="mySwiper"
         breakpoints={{
          
          0: {
            slidesPerView: 1,
          },
         
          768: {
            slidesPerView: 2,
          },
           
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        <SwiperSlide data-aos="fade-right">
            <img className='h-full' src="https://st5.depositphotos.com/1000975/64967/i/450/depositphotos_649678976-stock-photo-english-language-teacher-front-green.jpg" alt="" />
             <h3 className='text-xl my-3 font-semibold'>Carlos Rivera</h3>
             <div>
             <div className="flex justify-between text-lg">
             <span className="bg-yellow-200 text-yellow-700 px-4 py-1 rounded-3xl text-sm">Top Rated</span>
              <span className="flex items-center gap-1 font-semibold">
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
            <FaStar fill="yellow"/></span>
            </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <img className='h-full' src="https://st5.depositphotos.com/1000975/62451/i/450/depositphotos_624519088-stock-photo-young-english-language-teacher-sitting.jpg" alt="" />
             <h3 className='text-xl my-3 font-semibold'>Carlos Rivera</h3>
             <div>
             <div className="flex justify-between text-lg">
             <span className="bg-yellow-200 text-yellow-700 px-4 py-1 rounded-3xl text-sm">Top Rated</span>
              <span className="flex items-center gap-1 font-semibold">
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
            <FaStar fill="yellow"/></span>
            </div>
            </div>
        </SwiperSlide>
        <SwiperSlide data-aos="fade-left">
            <img className='h-full' src="https://st.depositphotos.com/1000975/52090/i/450/depositphotos_520909258-stock-photo-old-male-english-language-teacher.jpg" alt="" />
             <h3 className='text-xl my-3 font-semibold'>Carlos Rivera</h3>
             <div>
             <div className="flex justify-between text-lg">
             <span className="bg-yellow-200 text-yellow-700 px-4 py-1 rounded-3xl text-sm">Top Rated</span>
              <span className="flex items-center gap-1 font-semibold">
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
            <FaStar fill="yellow"/></span>
            </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <img className='h-full' src="https://st4.depositphotos.com/13194036/22902/i/450/depositphotos_229024310-stock-photo-smiling-male-teacher-glasses-sitting.jpg" alt="" />
             <h3 className='text-xl my-3 font-semibold'>Carlos Rivera</h3>
             <div>
             <div className="flex justify-between text-lg">
             <span className="bg-yellow-200 text-yellow-700 px-4 py-1 rounded-3xl text-sm">Top Rated</span>
              <span className="flex items-center gap-1 font-semibold">
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
            <FaStar fill="yellow"/></span>
            </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <img className='h-full' src="https://st5.depositphotos.com/2760050/65330/i/450/depositphotos_653307266-stock-photo-pondering-school-tutor-classroom-blackboard.jpg" alt="" />
             <h3 className='text-xl my-3 font-semibold'>Carlos Rivera</h3>
             <div>
             <div className="flex justify-between text-lg">
             <span className="bg-yellow-200 text-yellow-700 px-4 py-1 rounded-3xl text-sm">Top Rated</span>
              <span className="flex items-center gap-1 font-semibold">
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
             <FaStar fill="yellow"/>
            <FaStar fill="yellow"/></span>
            </div>
            </div>
        </SwiperSlide>
        
        
      </Swiper>
            </div>
        </div>
    );
};

export default TopRatedProviders;