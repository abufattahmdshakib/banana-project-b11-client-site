import React from 'react';
import { Helmet } from 'react-helmet-async';

const floatingEmojis = ['🌼', '🧑‍🌾', '🌿', '🪴', '🌱', '🌻'];

const EventsPage = () => {
    return (
        <div className="relative overflow-hidden  min-h-screen mt-12 p-8">
            <Helmet>
                <title>Banana Plant | Events Page</title>
            </Helmet>
            {/* 🌼🧑‍🌾🌿🪴🌱🌻 Floating Emoji Background */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {[...Array(60)].map((_, i) => (
                    <span
                        key={i}
                        className="absolute text-2xl animate-sprout"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 8}s`,
                            animationDuration: `${5 + Math.random() * 5}s`,
                            userSelect: 'none',
                        }}
                    >
                        {floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)]}
                    </span>
                ))}
            </div>

            <div
                className="p-8 bg-cover bg-center min-h-screen relative z-10"
                style={{ backgroundImage: "url('/images/herb-garden-bg.jpg')" }}
            >
                <div className="max-w-4xl mx-auto bg-green-50 bg-opacity-90 p-8 rounded-lg shadow-lg">
                    <h1 className="text-4xl font-bold mb-6 text-green-900 text-center">Eid Gardening Fest Events</h1>
                    <p className="mb-6 text-green-800 text-lg text-center">
                        Celebrate Eid with our hands-on community events, learning experiences, and garden fun!
                    </p>

                    {/* Event Cards */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🌸 Spring Planting Workshop</h2>
                        <p className="text-green-700 mb-2">📅 Date: June 5, 2025</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Seed starting tips</li>
                            <li>Soil preparation</li>
                            <li>Plant care basics</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🌿 Herb Gardening for Beginners</h2>
                        <p className="text-green-700 mb-2">📅 Date: June 12, 2025</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Choosing the right containers</li>
                            <li>Watering and sunlight tips</li>
                            <li>Harvesting herbs</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🌱 Organic Composting Basics</h2>
                        <p className="text-green-700 mb-2">📅 Date: June 19, 2025</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>What can be composted</li>
                            <li>Compost bin setup</li>
                            <li>Maintaining moisture and aeration</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🧑‍🌾 Gardening Q&A Session</h2>
                        <p className="text-green-700 mb-2">📅 Date: June 26, 2025</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Personalized plant care tips</li>
                            <li>Soil health insights</li>
                            <li>Integrated pest management</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🌻 Community Garden Volunteer Day</h2>
                        <p className="text-green-700 mb-2">📅 Date: July 3, 2025</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Planting and weeding</li>
                            <li>Garden maintenance</li>
                            <li>Fun activities and refreshments</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default EventsPage;
