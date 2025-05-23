import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import ShowGardenTip from '../../pages/BrowseTips/ShowGardenTip';

const TopTrendingTips = () => {
    const [tips, setTips] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/topTrendingTips')
            .then(res => res.json())
            .then(data => setTips(data))
            .catch(error => console.error('Error fetching top tips:', error));
    }, []);

    return (
        <div className="my-10 lg:w-10/12 mx-auto">
            <Helmet>
                <title>Top Trending Tips | Banana</title>
            </Helmet>
            <h2 className="text-3xl font-bold text-green-700 mb-6 text-center">Top Trending Garden Tips 🌿</h2>
            <div className="space-y-4">
                {tips.map(tip => (
                    <ShowGardenTip
                        key={tip._id}
                        graden={tip}
                        gradenTipData={tips}
                        setgradenTipData={setTips}
                    />
                ))}
            </div>
        </div>
    );
};

export default TopTrendingTips;
