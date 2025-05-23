import React, { useContext, useEffect, useState } from 'react';
import ShowGardenTip from '../BrowseTips/ShowGardenTip';
import { AuthContext } from '../Provider/AuthProvider';
import { Helmet } from 'react-helmet-async';

const MyTips = () => {
    const [gardenTipData, setGardenTipData] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchUserTips = async () => {
            if (!user?.email) return;

            try {
                const res = await fetch(`https://banana-server-side.vercel.app/myTips/${user.email}`);
                const data = await res.json();
                setGardenTipData(data);
            } catch (error) {
                console.error('Error fetching user tips:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserTips();
    }, [user?.email]);

    return (
        <div>
            <Helmet>
                <title>Banana Plant | My Tips</title>
            </Helmet>
            {
                loading ? (
                    <div className="text-center py-16">
                        <span className="loading loading-spinner loading-xl"></span>
                    </div>
                ) : (
                    <>
                        <div className='my-12'>
                            <div>
                                <h1 className="text-4xl text-center font-bold text-green-800 mb-2">🌿 My Garden Tips</h1>
                                <p className="text-green-700 text-center mb-6">
                                    Browse helpful gardening tips shared by our community! These ideas come from real gardeners with real experiences.
                                </p>
                            </div>
                            <div className='lg:w-10/12 mx-auto'>
                                <table className="table">
                                    <thead >
                                        <tr className='font-bold lg:text-xl text-green-800'>
                                            <th>Photo</th>
                                            <th></th>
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
                                            hasDelete={true}
                                            hasEdit={true}
                                        />
                                    ))
                                }
                            </div>
                        </div>
                    </>
                )
            }
        </div>
    );
};

export default MyTips;
