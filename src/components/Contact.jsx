import React from 'react';
import Cover from './Cover';
import img1 from '../assets/contact/banner.jpg'
import SectionTitle from './SectionTitle';
import './contact.css'
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
    return (
        <div>
            <Cover img={img1} title="CONTACT US"></Cover>
            <SectionTitle subHeading="Visit Us" heading="OUR LOCATION"></SectionTitle>
        
        <div className=' ml-5 mt-12'>
            <div className='flex lg:flex-row max-w-[1320px] mx-auto flex-col justify-between'>
            {/* 1 */}
           <div>
             <div className='flex flex-col'>
                <h1 className='font-semibold text-2xl mb-2 text-[#d99904]'>Write To Us</h1>
                <p className='text-gray-400 mb-7'>For general enquiries please email: <a className='text-blue-600' href="#">fidalgo@example.com</a></p>
           <label className="input input-bordered mb-4 flex items-center gap-2">
 
  <input type="text" className="grow" placeholder="Name" />
</label>
<label className="input input-bordered flex items-center mb-4 gap-2">

  <input type="email" className="grow" placeholder="Email" />
</label>
<textarea className="textarea textarea-bordered mb-4" placeholder="Message"></textarea>

           
           
            </div>
            <input type="submit" value="Submit" className='btn btn-warning' />
           </div>



           {/* 2 */}
           <div className='flex flex-col justify-center gap-12'>
            {/* 1 */}
            <div>
                    <h2 className='font-semibold text-2xl mb-2 text-[#d99904]'>Lunch Time</h2>
                    <p>// Monday to Sunday</p>
                    <p>10.30am – 3:00pm</p>
            </div>
            {/* 2 */}
            <div>
                    <h2 className='font-semibold text-2xl mb-2 text-[#d99904]'>Book A Table</h2>
                     <p> +33 (0) 123 45 67 89 / 123 45 67 88</p>
                     <p><a href="#">fidalgo@example.com</a></p>
            </div>

            {/* 3 */}
            <div>
                <h2 className='font-semibold text-2xl mb-2 text-[#d99904]'>Restaurant Address</h2>
                <p>Mirpur Dhaka</p>
            </div>
           </div>



           {/* 3 */}
           <div className='flex flex-col gap-12'>
            {/* 1 */}
            <div>
                <h2 className='font-semibold text-2xl mb-2 text-[#d99904]'>Dinner Time</h2>
             <p>// Monday to Sunday</p>
                    <p>6.30pm – 10:00pm</p>
            </div>
            {/* 2 */}
            <div>
                <h2 className='font-semibold text-2xl mb-2 text-[#d99904]'>Restaurant Contact</h2>
                <p> +33 (0) 123 45 67 89 / 123 45 67 88</p>
            <p>Viber, WhatsApp</p>
            </div>
           </div>
        </div>
        </div>


        <div className='contact-image mt-14 border-2 h-[300px]'>
            <div className='text-white p-2 md:p-0 mt-24 flex flex-col justify-center items-center' >
                <h1 className='text-xl'>Fidalgo newsletter</h1>
                <p className='text-center'>Subscribe to receive the latest news, announcements, and special offers
<div className=''>--------------------------------------------------------</div>
<div className='flex justify-center items-center gap-5 text-3xl mt-4'>
    
    <a href="#"><FaFacebook /></a>
    <a href="#"> <FaInstagram /></a>
    <a href="#"> <FaWhatsapp /></a>
   
   

</div>


</p>
            </div>

        </div>
        
        
        <div>
            <div className='mt-10'>
                <SectionTitle subHeading="Visit Us" heading="Our Location"></SectionTitle>
            </div>
            <div className='max-w-[1120px] mx-auto border-2 mt-10'>
                <div className='flex lg:flex-row flex-col lg:justify-between justify-center items-center'>
                {/* 1 */}
                <div className=' mb-6 lg:mb-0'>
                    <div>
                        <h2 className='text-[#BB8506] text-2xl font-semibold text-center mb-2'>Phone</h2>
                        <p className='text-gray-500'>+38 (012) 34 56 789</p>
                    </div>
                    
                </div>
                {/* 2 */}
                <div className=' mb-6 lg:mb-0'>
                    <div>
                        <h2 className='text-[#BB8506] text-2xl font-semibold mb-2 text-center'>Address</h2>
                        <p className='text-gray-500'>+38 (012) 34 56 789</p>
                    </div>
                   
                </div>
                {/* 3 */}
                <div className=' mb-6 lg:mb-0'>
                    <div>
                        <h2 className='text-[#BB8506] text-2xl mb-2 font-semibold text-center'>WORKING HOURS</h2>
                       
                       <p className='text-gray-500'>Mon - Fri: 08:00 - 22:00</p>
                       <p className='text-gray-500'>Sat - Sun: 10:00 - 23:00</p>
                    </div>
                    
                </div>
            </div>
            </div>
        </div>
        </div>
    );
};

export default Contact;