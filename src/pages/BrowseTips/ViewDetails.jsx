import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLoaderData, useNavigate } from 'react-router-dom';

const ViewDetails = () => {
    const gardenTip = useLoaderData();
    const navigate = useNavigate();

    const {
        imageUrl,
        name,
        plantType,
        difficulty,
        description,
        availability,
        category,
        totalLiked = 0,
    } = gardenTip;

    return (
        <div className="min-h-screen flex items-center justify-center bg-green-100 px-4 py-10">
            <Helmet>
                <title>Banana | View Details</title>
            </Helmet>
            <div className="max-w-2xl w-full bg-white shadow-xl rounded-2xl overflow-hidden">
                <img src={imageUrl} alt={name} className="w-full h-64 lg:h-96 object-fill" />
                <div className="p-6 space-y-4 text-green-800">
                    <h2 className="text-3xl font-extrabold">{name}</h2>
                    <p><span className="font-semibold">Category:</span> {category}</p>
                    <p><span className="font-semibold">Plant Type:</span> {plantType}</p>
                    <p><span className="font-semibold">Difficulty:</span> {difficulty}</p>
                    <p><span className="font-semibold">Availability:</span> {availability}</p>
                    <p><span className="font-semibold">Total Likes:</span> {totalLiked}</p> {/* ✅ Show Likes */}
                    <p><span className="font-semibold">Description:</span> {description}</p>

                    <button
                        onClick={() => navigate(-1)}
                        className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all duration-300"
                    >
                        ← Go Back
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ViewDetails;
