import React from 'react';
import BannerSlider from '../../pages/BannerSlider/BannerSlider';
import ExtraSectionsTow from '../../pages/ExtraSections/ExtraSectionsTow';
import ActiveGardeners from "../../pages/ActiveGardeners/ActiveGardeners";
import ExtraSectionOne from '../../pages/ExtraSections/ExtraSectionOne';
import { Helmet } from 'react-helmet-async';
import TopTrendingTips from '../ShareGarden/TopTrendingTips';


const Home = () => {
    return (
        <div className='mx-auto'>
            <Helmet>
                <title>Banana Plant | Home</title>
            </Helmet>
            <BannerSlider></BannerSlider>
            <div className='mt-12 mb-8'>
                <ActiveGardeners></ActiveGardeners>
            </div>
            <div>
                <TopTrendingTips></TopTrendingTips>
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