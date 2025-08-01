
import SectionTitle from './SectionTitle';

import img1 from '../assets/home/slide1.jpg'
import img2 from '../assets/home/slide2.jpg'
import img3 from '../assets/home/slide3.jpg'
import img4 from '../assets/home/slide4.jpg'
import img5 from '../assets/home/slide5.jpg'

import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';


 

const Category = () => {
    
    return (
        <div className='mt-2 md:mb-24 mb-16'>
            <div>
                <SectionTitle subHeading="---From 11:00am to 10:00pm---" heading="Order Online"></SectionTitle>
            </div>
            <div className='max-w-[350px] md:max-w-[680px] lg:max-w-[1320px] mx-auto'>
                <div className='md:mt-14 mt-5'>
                     
      <Swiper
        slidesPerView={4}
        spaceBetween={15}
        centeredSlides={true}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
       <SwiperSlide>
            <img src={img1} alt="" />
            <h3 className='md:text-4xl text-lg uppercase text-center text-white md:-mt-16 -mt-10'>Salads</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img2} alt="" />
            <h3 className='md:text-4xl text-lg uppercase text-center text-white md:-mt-16 -mt-10'>Soups</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img3} alt="" />
            <h3 className='md:text-4xl text-lg uppercase text-center text-white md:-mt-16 -mt-10'>Pizzas</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img4} alt="" />
            <h3 className='md:text-4xl text-lg uppercase text-center text-white md:-mt-16 -mt-10'>Drinks</h3>
        </SwiperSlide>
        <SwiperSlide>
            <img src={img5} alt="" />
            <h3 className='md:text-4xl text-lg uppercase text-center text-white md:-mt-16 -mt-10'>Desserts</h3>
        </SwiperSlide>
      </Swiper>
            </div>
            </div>
        </div>
    );
};

export default Category;