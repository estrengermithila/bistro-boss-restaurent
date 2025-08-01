import React from 'react';
import './chefs.css'
const ChefsService = () => {
    return (
       <div className='p-3 md:p-0'>
         <div className='chefs-image h-96 max-w-[1320px] mx-auto flex flex-col  justify-center items-center'>
            <div className='bg-white md:h-[200px] h-[250px] flex flex-col justify-center p-4 w-3/4'>
                <h2 className='text-center uppercase mb-2 font-bold text-2xl'>Bistro Boss</h2>
                <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, libero accusamus laborum deserunt ratione dolor officiis praesentium! Deserunt magni aperiam dolor eius dolore at, nihil iusto ducimus incidunt quibusdam nemo.</p>
            </div>
        </div>
       </div>
    );
};

export default ChefsService;