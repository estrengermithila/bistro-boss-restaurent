import React from 'react';
import Cover from './Cover';
import MenuItem from './MenuItem';
import { Link } from 'react-router-dom';

const MenuCategory = ({item,img,title}) => {
    return (
        <div >
       
            <div className='p-2 md:p-0'>
                <Cover img={img} title={title}></Cover>
            </div>
       
       <div className='grid md:mt-8 mt-3 p-4 lg:p-0 md:grid-cols-2 gap-4 md:gap-8 grid-cols-1 max-w-[1320px] mx-auto'>
        {
            item.map(item=><MenuItem key={item?._id} item={item}></MenuItem>)
        }
       </div>
 <div className=' mb-4 md:mt-5 p-2 max-w-[1320px] mx-auto'>
            <Link to={`/shop/${title}`}>
            <button className="btn btn-outline border-0 border-b-4 border-[#BB8506]">View {title} menu</button>
            </Link>
           </div>

        </div>
    );
};

export default MenuCategory;