import React from 'react';
import AddShare from './AddShare';

const ShareGardenTip = () => {
    return (
        <div className='my-16'>
            <h1 className="lg:text-5xl mb-14 text-2xl text-center font-bold  text-green-900">➕Share a Garden Tip</h1>
            <div>
                <AddShare></AddShare>
            </div>
        </div>
    );
};

export default ShareGardenTip;