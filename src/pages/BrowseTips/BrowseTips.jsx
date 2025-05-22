import React, { useState } from 'react';
import ShowGardenTip from './ShowGardenTip';
import { useLoaderData } from 'react-router';

const BrowseTips = () => {
    const initalgradenTipData = useLoaderData();

    const [gradenTipData, setgradenTipData] = useState(initalgradenTipData);
    return (
        <div>
            <div className='my-12'>
                <div>
                    <h1 className="text-4xl text-center font-bold text-green-800 mb-2">🌿 Shared Garden Tips</h1>
                    <p className="text-green-700 text-center mb-6">
                        Browse helpful gardening tips shared by our community! These ideas come from real gardeners with real experiences.
                    </p>
                </div>
                <div className='lg:w-10/12 mx-auto'>
                    <table className="table">
                        <thead >
                            <tr className='font-bold lg:text-xl text-green-800'>
                                <th>Photo</th>
                                <th>Name</th>
                                <th>category</th>
                                <th></th>
                            </tr>
                        </thead>
                    </table>
                </div>
                <div className='px-2'>
                    {
                    gradenTipData.map(graden => <ShowGardenTip key={graden._id} gradenTipData={gradenTipData} setgradenTipData={setgradenTipData} graden={graden}></ShowGardenTip>)
                }
                </div>
            </div>

        </div>
    );
};

export default BrowseTips;