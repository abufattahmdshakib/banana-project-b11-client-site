import React from 'react';
import AddShare from './AddShare';
import { Helmet } from 'react-helmet-async';

const ShareGardenTip = () => {
    return (
        <div className='my-16'>
            <Helmet>
                <title>Banana Plant | Share Garden Tip</title>
            </Helmet>
            <h1 className="lg:text-5xl mb-14 text-2xl text-center font-bold  text-green-900">➕Share a Garden Tip</h1>
            <div>
                <AddShare></AddShare>
            </div>
        </div>
    );
};

export default ShareGardenTip;