import React from 'react';

const ExploerGardenerCard = ({ gardener }) => {
    return (
      <div className="bg-green-700 hover:bg-green-800 shadow-md rounded-2xl my-12 p-4 w-full max-w-2xl mx-auto hover:shadow-lg transition text-white flex flex-col md:flex-row items-center gap-6">
    {/* Gardener Image */}
    <img
        src={gardener.image}
        alt={gardener.gardenersName}
        className="w-full md:w-1/3 lg:w-72 lg:h-72 h-52 object-cover rounded-xl"
    />

    {/* Gardener Info */}
    <div className="flex-1 space-y-2 text-base">
        <h2 className="text-2xl font-bold">{gardener.gardenersName}</h2>
        <p className="text-lg">📍 {gardener.location}</p>
        <p><span className="font-semibold">Age:</span> {gardener.age}</p>
        <p><span className="font-semibold">Gender:</span> {gardener.gender}</p>
        <p>
            <span className="font-semibold">Status:</span>{' '}
            <span className={gardener.status === 'Active' ? 'text-lime-200 font-bold' : 'text-red-300 font-bold'}>
                {gardener.status}
            </span>
        </p>
        <p><span className="font-semibold">Experience:</span>🪴 {gardener.experiences}</p>
        <p><span className="font-semibold">Total Shared Tips:</span> 🌱 {gardener.totalSharedTips}</p>
    </div>
</div>
    );
};

export default ExploerGardenerCard;