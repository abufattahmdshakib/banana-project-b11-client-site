import React from 'react';
import { Link } from 'react-router';

const floatingEmojis = ['🌿', '🪴', '🌱', '🌞', '🐞'];

const TipsPage = () => {
    return (
        <div className="relative overflow-hidden min-h-screen p-8">
            {/* 🌿🪴🌱🌞🐞 Floating Emoji Background */}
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
                    <h1 className="text-4xl font-bold mb-6 text-green-900 text-center">Herb Gardening Tips</h1>
                    <p className="mb-6 text-green-800 text-lg text-center">
                        Discover easy and effective ways to grow herbs at home, perfect for balconies and small spaces.
                    </p>

                    {/* Sections */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🌿 Choosing the Right Herbs</h2>
                        <p className="text-green-700 mb-2">Start with easy-to-grow herbs that thrive indoors or on balconies:</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Basil – great for cooking and fragrant</li>
                            <li>Mint – grows fast but keep it contained</li>
                            <li>Thyme – drought tolerant and versatile</li>
                            <li>Parsley – rich in nutrients and simple to grow</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🌞 Sunlight & Watering</h2>
                        <p className="text-green-700 mb-2">Most herbs need at least 4-6 hours of sunlight daily. Water moderately:</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Use well-draining pots</li>
                            <li>Water when top inch of soil feels dry</li>
                            <li>Avoid waterlogging the roots</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🪴 Potting & Soil Tips</h2>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Use light, airy potting mix with good drainage</li>
                            <li>Repot herbs every 1-2 years to refresh soil</li>
                            <li>Add organic compost for nutrients</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">✂️ Pruning & Harvesting</h2>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Regularly pinch back growth to encourage bushiness</li>
                            <li>Harvest leaves in the morning for best flavor</li>
                            <li>Remove dead or yellowing leaves promptly</li>
                        </ul>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-3 text-green-900">🐞 Pest Control Naturally</h2>
                        <p className="text-green-700 mb-2">Use gentle, natural remedies to keep pests away:</p>
                        <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
                            <li>Neem oil spray</li>
                            <li>Soap and water solution</li>
                            <li>Introduce beneficial insects like ladybugs</li>
                        </ul>
                    </section>

                    <div className="card-actions flex justify-center mt-6">
                        <Link to="/" className="text-2xl font-medium text-white border-2 rounded-xl py-2 px-8 bg-green-700 hover:bg-green-800 transition">
                            Go Back Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TipsPage;
