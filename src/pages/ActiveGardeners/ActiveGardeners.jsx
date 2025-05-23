import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';

const ActiveGardeners = () => {
    const [activeGardeners, setActiveGardeners] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const start = Date.now();
        fetch('http://localhost:5000/users')
            .then(res => res.json())
            .then(data => {
                const filtered = data.filter(gardener => gardener.status === 'Active');
                setActiveGardeners(filtered);

                const duration = Date.now() - start;
                const minimumLoadingTime = 300;

                const delay = Math.max(0, minimumLoadingTime - duration);
                setTimeout(() => setLoading(false), delay);
            })
            .catch(error => {
                console.error("Error fetching gardeners:", error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="text-center py-10 text-xl font-medium text-green-600">
                <span className="loading loading-spinner loading-xl"></span>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-6">
            <Helmet>
                <title>Banana | Active Gardeners</title>
            </Helmet>
            <h1 className="text-4xl font-bold text-green-800 mb-18 text-center">🌿 Active Gardeners</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeGardeners.map((gardener, index) => (
                    <div
                        key={index}
                        className="bg-green-700 hover:bg-green-800 shadow-md rounded-2xl p-4 text-white flex flex-col md:flex-row items-center gap-6"
                    >
                        <img
                            src={gardener.image}
                            alt={gardener.gardenersName}
                            className="w-full md:w-1/3 lg:w-72 h-72 object-cover rounded-xl"
                        />
                        <div className="flex-1 space-y-2 text-base">
                            <h2 className="text-2xl font-bold">{gardener.gardenersName}</h2>
                            <p className="text-lg">🏡 {gardener.location}</p>
                            <p><span className="font-semibold">Age:</span> {gardener.age}</p>
                            <p><span className="font-semibold">Gender:</span> {gardener.gender}</p>
                            <p>
                                <span className="font-semibold">Status:</span>{' '}
                                <span className="text-lime-200 font-bold">{gardener.status}</span>
                            </p>
                            <p><span className="font-semibold">Experience:</span>🪴 {gardener.experiences}</p>
                            <p><span className="font-semibold">Total Shared Tips:</span> 🌱 {gardener.totalSharedTips}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActiveGardeners;
