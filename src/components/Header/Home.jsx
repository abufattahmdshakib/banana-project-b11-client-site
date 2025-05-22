import React from 'react';
import BannerSlider from '../../pages/BannerSlider/BannerSlider';
import ExtraSectionsTow from '../../pages/ExtraSections/ExtraSectionsTow';
import ActiveGardeners from "../../pages/ActiveGardeners/ActiveGardeners";


const Home = () => {
    return (
        <div className='mx-auto'>
            <BannerSlider></BannerSlider>
            <div>
                <ActiveGardeners></ActiveGardeners>
            </div>
            <div>
                <ExtraSectionsTow></ExtraSectionsTow>
            </div>            
        </div>
        
    );
};

export default Home;