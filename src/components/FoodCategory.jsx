import React from 'react';

const FoodCategory = ({item}) => {
      const {_id,image,name,recipe,category,price} = item
    return (
        <div className='mb-4'>
            <div className="card bg-base-100 h-96 shadow-xl">
  <figure className="px-10 pt-10">
    <img
      src={image}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title text-[#BB8506]">{name}</h2>
    <p>{recipe}</p>
    <div className="card-actions">
      <button className="btn btn-outline border-0 border-b-4 border-[#BB8506]">Add To Cart</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default FoodCategory;