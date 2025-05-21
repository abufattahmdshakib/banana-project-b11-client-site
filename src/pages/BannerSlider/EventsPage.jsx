import { Link } from 'react-router-dom'; 

const floatingEmojis = ['🌼', '🧑‍🌾', '🌿', '🪴', '🌱', '🌻'];

const EventsPage = () => {
    return (
        <div className="relative overflow-hidden min-h-screen p-8">
            {/* Floating Background Emojis */}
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
                        }}
                    >
                        {floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)]}
                    </span>
                ))}
            </div>

            <div className="relative z-10 p-8 max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-center text-green-800">Eid Gardening Fest Events</h1>

                {/* Event Cards */}
                <div className="mb-6 p-4 border rounded-lg shadow-sm bg-green-50">
                    <h2 className="text-2xl font-semibold mb-1 text-green-900">Spring Planting Workshop</h2>
                    <p className="text-green-700 mb-2">Date: June 5, 2025</p>
                    <p className="text-green-800">Join us for a hands-on workshop where you’ll learn the best practices for planting vegetables and flowers this spring.</p>
                    <ul className="list-disc list-inside mt-2 text-green-700 font-medium">
                        <li>Seed starting tips</li>
                        <li>Soil preparation</li>
                        <li>Plant care basics</li>
                    </ul>
                </div>

                <div className="mb-6 p-4 border rounded-lg shadow-sm bg-green-50">
                    <h2 className="text-2xl font-semibold mb-1 text-green-900">Herb Gardening for Beginners</h2>
                    <p className="text-green-700 mb-2">Date: June 12, 2025</p>
                    <p className="text-green-800">Learn how to grow aromatic herbs like basil, mint, and thyme right on your balcony or windowsill.</p>
                    <ul className="list-disc list-inside mt-2 text-green-700 font-medium">
                        <li>Choosing the right containers</li>
                        <li>Watering and sunlight tips</li>
                        <li>Harvesting herbs</li>
                    </ul>
                </div>

                <div className="mb-6 p-4 border rounded-lg shadow-sm bg-green-50">
                    <h2 className="text-2xl font-semibold mb-1 text-green-900">Organic Composting Basics</h2>
                    <p className="text-green-700 mb-2">Date: June 19, 2025</p>
                    <p className="text-green-800">Discover how to create nutrient-rich compost using kitchen scraps and garden waste to improve your soil naturally.</p>
                    <ul className="list-disc list-inside mt-2 text-green-700 font-medium">
                        <li>What can be composted</li>
                        <li>Compost bin setup</li>
                        <li>Maintaining moisture and aeration</li>
                    </ul>
                </div>

                <div className="mb-6 p-4 border rounded-lg shadow-sm bg-green-50">
                    <h2 className="text-2xl font-semibold mb-1 text-green-900">Gardening Q&A Session</h2>
                    <p className="text-green-700 mb-2">Date: June 26, 2025</p>
                    <p className="text-green-800">Bring your gardening questions and get expert advice on pests, diseases, and seasonal challenges.</p>
                    <ul className="list-disc list-inside mt-2 text-green-700 font-medium">
                        <li>Personalized plant care tips</li>
                        <li>Soil health insights</li>
                        <li>Integrated pest management</li>
                    </ul>
                </div>

                <div className="mb-6 p-4 border rounded-lg shadow-sm bg-green-50">
                    <h2 className="text-2xl font-semibold mb-1 text-green-900">Community Garden Volunteer Day</h2>
                    <p className="text-green-700 mb-2">Date: July 3, 2025</p>
                    <p className="text-green-800">Help us beautify the local community garden! Great opportunity to meet fellow gardeners and make a difference.</p>
                    <ul className="list-disc list-inside mt-2 text-green-700 font-medium">
                        <li>Planting and weeding</li>
                        <li>Garden maintenance</li>
                        <li>Fun activities and refreshments</li>
                    </ul>
                </div>

                <div className="card-actions flex justify-center mt-6">
                    <Link to="/" className="text-2xl font-medium text-blue-900 border-2 rounded-xl py-2 px-6 bg-green-200 hover:bg-green-300 transition">
                        Go Back Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default EventsPage;
