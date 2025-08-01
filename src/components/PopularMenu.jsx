import React, { useEffect, useState } from 'react';
import SectionTitle from './SectionTitle';
import { data } from 'autoprefixer';
import MenuItem from './MenuItem';
import useMenu from './useMenu';

const PopularMenu = () => {
    // const [menu,setMenu] = useState([])
    // useEffect(() =>{
    //     fetch('menu.json')
    //     .then(res=>res.json())
    //     .then(data=>{
    //         const popularMenu= data.filter(item=>item.category==='popular')
    //         setMenu(popularMenu)
    //     })
    // },[])

    const [menu] = useMenu()
    const popularMenu = menu.filter(item=>item.category==='popular')
    return (
        <div className='md:mt-12'>
           
        
        <div className='grid md:mt-8 mt-3 p-4 lg:p-0 md:grid-cols-2 gap-4 md:gap-8 grid-cols-1 max-w-[1320px] mx-auto'>
            {
                popularMenu.map(item=><MenuItem key={item._id} item={item}></MenuItem>)
            }
        </div>
        <div className='flex flex-col justify-center items-center mb-4 md:mt-5'>
            <button className="btn btn-outline border-0 border-b-4 border-[#BB8506]">View Full Popular Menu</button>
           </div>
        
        </div>
    );
};

export default PopularMenu;