import React, { useEffect, useState } from 'react';
import ShowGardenTip from './ShowGardenTip';
import { useLoaderData } from 'react-router';
import { Helmet } from 'react-helmet-async';

const BrowseTips = () => {
    const initialGardenTipData = useLoaderData();
    const [gardenTipData, setGardenTipData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [difficultyFilter, setDifficultyFilter] = useState('All');

    useEffect(() => {
        if (initialGardenTipData) {
            const timeout = setTimeout(() => {
                setGardenTipData(initialGardenTipData);
                setLoading(false);
            }, 200);
            return () => clearTimeout(timeout);
        }
    }, [initialGardenTipData]);

    const filteredTips = difficultyFilter === 'All'
        ? gardenTipData
        : gardenTipData.filter(tip => tip.difficulty === difficultyFilter);

    return (
        <div className="my-12">
            <Helmet>
                <title>Banana Plant | Browse Tips</title>
            </Helmet>
            {loading ? (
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

                        {/* Filter Dropdown */}
                        <div className="text-center mb-6">
                            <label htmlFor="difficulty" className="mr-2 text-green-800 text-3xl font-semibold">Filter by Difficulty:</label>
                            <select
                                id="difficulty"
                                value={difficultyFilter}
                                onChange={(e) => setDifficultyFilter(e.target.value)}
                                className="border-2 border-green-700 text-green-700 text-xl rounded p-1"
                            >
                                <option value="All">All</option>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <table className="table w-full mb-4">
                            <thead>
                                <tr className='font-bold lg:text-xl text-green-800'>
                                    <th></th>
                                    <th>Photo</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th></th>
                                </tr>
                            </thead>
                        </table>

                        {filteredTips.length === 0 ? (
                            <div className="text-center text-red-600 font-bold text-xl py-6">
                                <small>😕 Oops! No tips found for this difficulty level. Try selecting another filter or share your own tip! 🌿</small>

                            </div>
                        ) : (
                            <div className="w-full mx-auto space-y-6">
                                { filteredTips?.length > 0 && filteredTips.map(garden => (
                                    <ShowGardenTip
                                        key={garden._id}
                                        gradenTipData={gardenTipData}
                                        setgradenTipData={setGardenTipData}
                                        graden={garden}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default BrowseTips;
