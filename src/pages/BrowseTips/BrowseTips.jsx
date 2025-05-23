import React, { useEffect, useState } from 'react';
import ShowGardenTip from './ShowGardenTip';
import { useLoaderData } from 'react-router';

const BrowseTips = () => {
    const initialGardenTipData = useLoaderData();
    const [gardenTipData, setGardenTipData] = useState([]);
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (initialGardenTipData) {
        const timeout = setTimeout(() => {
            setGardenTipData(initialGardenTipData);
            setLoading(false);
        }, 200);
        return () => clearTimeout(timeout);
    }
}, [initialGardenTipData]);


    return (
        <div className="my-12 ">
            {
                loading ? (
                    <div className="text-center py-16">
                      <span className="loading loading-spinner loading-xl"></span>
                    </div>
                ) : (
                    <>
                        <div>
                            <h1 className="text-4xl text-center font-bold text-green-800 mb-2">🌿 Shared Garden Tips</h1>
                            <p className="text-green-700 text-center mb-6">
                                Browse helpful gardening tips shared by our community! These ideas come from real gardeners with real experiences.
                            </p>
                        </div>
                        <div className='lg:w-10/12 mx-auto'>
                            <table className="table">
                                <thead>
                                    <tr className='font-bold lg:text-xl text-green-800'>
                                        <th>Photo</th>
                                        <th>Name</th>
                                        <th>Category</th>
                                        <th></th>
                                    </tr>
                                </thead>
                            </table>
                        </div>
                        <div className='px-2'>
                            {
                                gardenTipData.map(garden => (
                                    <ShowGardenTip
                                        key={garden._id}
                                        gradenTipData={gardenTipData}
                                        setgradenTipData={setGardenTipData}
                                        graden={garden}
                                    />
                                ))
                            }
                        </div>
                    </>
                )
            }
        </div>
    );
};

export default BrowseTips;
