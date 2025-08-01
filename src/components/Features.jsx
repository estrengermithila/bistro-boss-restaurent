import React from 'react';
import SectionTitle from './SectionTitle';
import './features.css'
import img1 from '../assets/home/featured.jpg'

const Features = () => {
    return (
        <div className='mb-10 lg:mt-16 md:mt-12 mt-5'>
            <div className='mb-8'>
                <SectionTitle subHeading="Check it out" heading="Form Our Menu"></SectionTitle>
            </div>
         <div className='p-2 md:p-0'>
               <div className='featured-image bg-fixed'>
            <div className='flex flex-col md:flex-row justify-center p-4 md:p-0 md:p-0 gap-10 h-[550px] items-center bg-slate-500 bg-opacity-60'>
                <div className='md:w-[500px]'>
                    <img  src={img1} alt="" />
                </div>
                <div className='text-white'>
                    <p className='font-semibold'>March20,2023</p>
                    <h3>WHERE CAN I GET SOME?</h3>
                    <p className='mb-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eos, est.</p>
                <button className="btn btn-outline border-0 border-b-4 border-[#BB8506]">Read More</button>
                </div>
            </div>
            </div>
         </div>
        </div>
    );
};

export default Features;