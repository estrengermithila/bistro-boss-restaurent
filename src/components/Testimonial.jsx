import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import SectionTitle from './SectionTitle';
import { Rating } from '@smastrom/react-rating'

import '@smastrom/react-rating/style.css'

const Testimonial = () => {
    const [review,setReview] = useState([])
    useEffect(() =>{
        fetch('review.json')
        .then(res=>res.json())
        .then(data=>{
            setReview(data)
        })
    },[])
    return (
        <div>
            <div>
                <SectionTitle subHeading="What Our Client Say" heading="Testimonials"></SectionTitle>
            </div>
            <div className='max-w-[1320px] mx-auto'>
                <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
       {
        review.map(review=> <SwiperSlide key={review?._id}>
<div>
    <div className='flex items-center justify-center mt-4 md:mt-8'>
         <Rating
      style={{ maxWidth: 180 }}
      value={review?.rating}
      
    />
    </div>
    <p className='p-4 text-center'>{review?.details}</p>
    <h1 className='text-[#BB8506] font-semibold text-2xl text-center mb-2 '>{review?.name}</h1>
</div>
        </SwiperSlide>)
       }
      </Swiper>
            </div>
        </div>
    );
};

export default Testimonial;