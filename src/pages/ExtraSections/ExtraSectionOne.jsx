import React, { useState } from 'react';

const events = [
    {
        title: '🌸 Spring Bloom Fiesta',
        description: 'Celebrate the beauty of spring with floral exhibitions, planting demos, and community gardening games.',
        highlights: ['🌷 Flower showcases', '🎨 Pot decorating', '🌼 Plant giveaways']
    },
    {
        title: '🌿 Urban Garden Bootcamp',
        description: 'Learn how to build a thriving garden in your apartment balcony.',
        highlights: ['🏢 Balcony layouts', '🧰 Container hacks', '☀️ Light optimization']
    },
    {
        title: '🍅 Grow Your Own Veggies Workshop',
        description: 'Master the basics of vegetable gardening at home.',
        highlights: ['🥬 Crop rotation tips', '🌱 Organic fertilizers', '🪴 Small space growing']
    },
    {
        title: '💧 Efficient Watering Seminar',
        description: 'Discover sustainable watering techniques and DIY drip systems.',
        highlights: ['🚿 Drip setup demo', '💧 Water-saving methods', '🌦 Seasonal adjustments']
    },
    {
        title: '🌾 Backyard Permaculture Event',
        description: 'Design a self-sufficient garden space using permaculture.',
        highlights: ['🌻 Companion planting', '🦋 Pest control', '🔁 Circular planting']
    },
    {
        title: '🪴 Houseplants Styling & Care',
        description: 'Care secrets and decor tips for beautiful indoor plants.',
        highlights: ['🪟 Light matching', '🎍 Shelf styling', '💦 Care routines']
    },
    {
        title: '🌻 Kids Gardening Day',
        description: 'Fun, hands-on gardening activities for children.',
        highlights: ['🎨 Pot painting', '🌱 Seed sprouting', '💧 Watering games']
    },
    {
        title: '🌳 Tree Care & Pruning Masterclass',
        description: 'Learn when and how to prune your garden trees.',
        highlights: ['✂️ Pruning schedule', '🍂 Seasonal care', '🌿 Tree nutrition']
    }
];

const ExtraSectionOne = () => {
    const [visibleCount, setVisibleCount] = useState(1);

    const handleSeeMore = () => {
        setVisibleCount(prev => Math.min(prev + 2, events.length));
    };

    const handleHideAll = () => {
        setVisibleCount(1);
    };

    return (
        <div className="px-4 py-10 lg:w-11/12 mx-auto rounded-xl mb-16 bg-green-700 text-white">
            <section className="text-center mb-10">
                <h1 className="lg:text-4xl text-3xl font-bold mb-4">
                    Explore Local & Online Garden Events Near You 🌼
                </h1>
                <p className="text-xl max-w-2xl mx-auto">
                    Discover insightful events that enrich your gardening journey — from seasonal workshops to interactive plant styling classes.
                </p>
            </section>

            <div className="space-y-6 max-w-4xl mx-auto">
                {events.slice(0, visibleCount).map((event, index) => (
                    <div key={index} className=" border text-green-900 bg-white p-6 rounded-xl shadow-lg">
                        <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
                        <p className="text-lg mb-3">{event.description}</p>
                        <ul className="list-disc list-inside space-y-1 pl-2">
                            {event.highlights.map((point, i) => (
                                <li key={i}>{point}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="text-center mt-8 space-x-4">
                {visibleCount < events.length && (
                    <button
                        onClick={handleSeeMore}
                        className="bg-white text-green-800 px-6 py-2 rounded-full hover:bg-green-200 text-lg transition"
                    >
                        See More
                    </button>
                )}
                {visibleCount > 1 && (
                    <button
                        onClick={handleHideAll}
                        className=" text-white px-6 py-2 rounded-full bg-red-900  hover:bg-red-800 text-lg transition"
                    >
                        Hide All
                    </button>
                )}
            </div>
        </div>
    );
};

export default ExtraSectionOne;
