import React from 'react';
import BannerSlider from '../../pages/BannerSlider/BannerSlider';
import ExtraSectionsTow from '../../pages/ExtraSections/ExtraSectionsTow';


const Home = () => {
    return (
        <div className='mx-auto'>
            <BannerSlider></BannerSlider>
            <div>
                <ExtraSectionsTow></ExtraSectionsTow>
            </div>            
        </div>
        
    );
};

export default Home;