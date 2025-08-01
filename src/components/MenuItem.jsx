import React from 'react';

const MenuItem = ({item}) => {
    const {image,name,recipe,category,price} = item
    return (
        <div className='mb-2'>
           <div className='flex gap-3 flex-row justify-center items-center'>
            <div>
                 <img className='w-36' style={{borderRadius:'0px 200px 200px 200px'}} src={image} alt="" />
            </div>
            <div>
                <h1 className='font-bold'>{name}---------------</h1>
                <p>{recipe}</p>
            </div>
            <div>
                <p className='text-[#BB8506]'>${price}</p>
            </div>
           </div>
           
        </div>
    );
};

export default MenuItem;