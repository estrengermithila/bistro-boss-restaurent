import React from 'react';
import FoodCategory from './FoodCategory';

const OrderItem = ({item}) => {
    return (
        <div>
            <div className='grid p-3 lg:grid-cols-4 gap-2 grid-cols-1 md:grid-cols-2 max-w-[1580px] mx-auto'>
            {
                item.map(item=><FoodCategory key={item._id} item={item}></FoodCategory>)
            }
        </div>
        </div>
    );
};

export default OrderItem;