import React from 'react';

const SectionTitle = ({heading,subHeading}) => {
    return (
         <div className='lg:w-[424px] mx-auto p-5 md:p-0  md:w-4/12'>
            <p className='italic md:text[25px] py-3 text-[#D99904] text-center'>{subHeading}</p> 
            {/* <div className='divider hidden lg:block w-96 font-semibold mb-0'></div> */}
            <h3 className='font-semibold py-3 mb-2 border-y-2 lg:text-[35px] uppercase text-2xl md:text-4xl text-center mt-0'>{heading}</h3>
            {/* <div className='divider hidden lg:block w-96 font-semibold mt-0'></div> */}
        </div>
    );
};

export default SectionTitle;