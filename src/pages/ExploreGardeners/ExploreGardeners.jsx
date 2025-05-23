import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import ExploerGardenerCard from './ExploerGardenerCard';
import { Helmet } from 'react-helmet-async';

const ExploreGardeners = () => {
    const ExploreGardenersData = useLoaderData();
    const [ExploreGardenTipData, setGardenTipData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (ExploreGardenersData) {
            const timeout = setTimeout(() => {
                setGardenTipData(ExploreGardenersData);
                setLoading(false);
            }, 200);
            return () => clearTimeout(timeout);
        }
    }, [ExploreGardenersData]);

    return (
        <div>
            <Helmet>
                <title>Banana Plant | Explore Gardeners</title>
            </Helmet>
            <h1 className="lg:text-5xl text-3xl font-bold text-green-800 mt-8 mb-4 text-center">🌿 Meet Inspiring Gardeners</h1>
            <p className="text-xl text-green-800 text-center max-w-3xl mx-auto">
                Discover passionate gardeners from around the community. Learn about their unique gardening styles, experiences, and tips to help your garden flourish.
            </p>

            {
                loading ? (
                    <div className="text-center py-16">
                        <span className="loading loading-spinner loading-xl"></span>
                    </div>
                ) : (
                    <>
                        <div className='grid lg:grid-cols-2 gap-x-10 px-2 grid-cols-1 lg:w-11/12 mx-auto '>
                            {
                              ExploreGardenTipData?.length > 0 &&  ExploreGardenTipData?.map(gardener => <ExploerGardenerCard key={gardener._id} gardener={gardener}>
                                </ExploerGardenerCard>)
                            }
                        </div>
                    </>
                )
            }
        </div>
    );
};

export default ExploreGardeners;
