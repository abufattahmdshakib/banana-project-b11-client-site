import React from 'react';
import BannerSlider from '../../pages/BannerSlider/BannerSlider';
import ExtraSectionsTow from '../../pages/ExtraSections/ExtraSectionsTow';
import ActiveGardeners from "../../pages/ActiveGardeners/ActiveGardeners";
import ExtraSectionOne from '../../pages/ExtraSections/ExtraSectionOne';


const Home = () => {
    return (
        <div className='mx-auto'>
            <BannerSlider></BannerSlider>
            <div className='mt-12 mb-8'>
                <ActiveGardeners></ActiveGardeners>
            </div>
            <div>
                <ExtraSectionOne></ExtraSectionOne>
            </div>            
            <div>
                <ExtraSectionsTow></ExtraSectionsTow>
            </div>            
        </div>
        
    );
};

export default Home;