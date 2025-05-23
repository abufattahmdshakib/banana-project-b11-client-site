import React from 'react';
import { Helmet } from 'react-helmet-async';

const floatingEmojis = ['🌿', '🪴', '🌱', '🍃', '🌾'];

const CompostingPage = () => {
  return (
    <div className="relative overflow-hidden min-h-screen mt-12 p-8">
      <Helmet>
        <title>Banana Plant | Composting Page</title>
      </Helmet>
      {/* Floating Emoji Background */}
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

      {/* Background image and main content */}
      <div
        className="p-8 bg-cover bg-center min-h-screen relative z-10"
        style={{ backgroundImage: "url('/images/compost-bg.jpg')" }}
      >
        <div className="max-w-4xl mx-auto bg-green-50 bg-opacity-90 p-8 rounded-lg shadow-lg">
          <h1 className="text-4xl font-bold mb-6 text-green-900 text-center">Composting Guide</h1>
          <p className="mb-6 text-green-800 text-lg text-center">
            Learn to compost at home and turn waste into valuable soil for your garden!
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3 text-green-900">🍂 What Can Be Composted?</h2>
            <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
              <li>Vegetable scraps</li>
              <li>Fruit peels</li>
              <li>Used tea leaves and coffee grounds</li>
              <li>Eggshells</li>
              <li>Dry leaves and grass clippings</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3 text-green-900">🚫 What Not to Compost</h2>
            <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
              <li>Meat or fish leftovers</li>
              <li>Dairy products</li>
              <li>Oily or cooked food</li>
              <li>Plastic or metal items</li>
              <li>Diseased plants</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3 text-green-900">🪴 How to Build a Compost Bin</h2>
            <p className="text-green-700 mb-2">You can easily set up a small compost bin on your balcony or backyard:</p>
            <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
              <li>Use a bucket or container with a lid and air holes</li>
              <li>Layer dry and wet materials alternately</li>
              <li>Turn the contents regularly for airflow</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-3 text-green-900">🌱 Maintenance & Harvest</h2>
            <ul className="list-disc list-inside text-green-700 font-medium space-y-1">
              <li>Keep the compost moist (like a wrung-out sponge)</li>
              <li>Turn it every 3–4 days</li>
              <li>After 6–8 weeks, dark, earthy-smelling compost will be ready</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CompostingPage;
