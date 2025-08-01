import React from 'react';
import Banner from './Banner';
import Category from './Category';
import ChefsService from './ChefsService';
import PopularMenu from './PopularMenu';
import Features from './Features';
import Testimonial from './Testimonial';
import SectionTitle from './SectionTitle';

const Home = () => {
    return (
        <div>
            <Banner />
            <Category />
            <ChefsService />
             <SectionTitle subHeading="Check it out" heading="Form Our Menu" ></SectionTitle>
            <PopularMenu />
            <Features />
            <Testimonial />
        </div>
    );
};

export default Home;