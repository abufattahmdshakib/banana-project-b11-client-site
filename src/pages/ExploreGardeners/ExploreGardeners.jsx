import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import ExploerGardenerCard from './ExploerGardenerCard';

const ExploreGardeners = () => {
    const ExploreGardenersData = useLoaderData();
    const [ExploreGardenTipData, setGardenTipData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (ExploreGardenersData) {
            const timeout = setTimeout(() => {
                setGardenTipData(ExploreGardenersData);
                setLoading(false);
            }, 200);
            return () => clearTimeout(timeout);
        }
    }, [ExploreGardenersData]);

    return (
        <div>
            {
                loading ? (
                    <div className="text-center py-16">
                        <span className="loading loading-spinner loading-xl"></span>
                    </div>
                ) : (
                    <>
                        <div className='grid lg:grid-cols-2 gap-5 px-2 grid-cols-1 lg:w-11/12 mx-auto '>
                            {
                                ExploreGardenTipData.map(gardener => <ExploerGardenerCard key={gardener._id} gardener={gardener}>
                                </ExploerGardenerCard>)
                            }
                        </div>
                    </>
                )
            }
        </div>

        // <div className="max-w-6xl mx-auto p-6 mt-12 space-y-12">
        //     {/* Intro Section */}
        //     <section className="text-center">
        //         <h1 className="text-5xl font-bold text-green-900 mb-4">Meet Inspiring Gardeners</h1>
        //         <p className="text-lg text-green-700">
        //             Discover stories, techniques, and wisdom from passionate gardeners around the world.
        //         </p>
        //     </section>

        //     {/* Section: Gardener Profile 1 */}
        //     <section className="flex flex-col md:flex-row gap-6 items-center bg-green-50 p-6 rounded-lg shadow-md">
        //         <img src="https://i.ibb.co/Wv7c6vFq/ufcjj-512.webpg" alt="Gardener 1" className="w-full md:w-1/3 rounded-lg shadow-lg" />
        //         <div>
        //             <h2 className="text-3xl font-semibold text-green-800">Anika - Urban Balcony Gardener</h2>
        //             <p className="mt-2 text-green-700">
        //                 Anika turned her small city balcony into a thriving herb garden. She teaches people how to grow basil,
        //                 mint, and rosemary in containers using recycled materials.
        //             </p>
        //             <ul className="mt-3 list-disc list-inside text-green-700">
        //                 <li>How to make compost in a bucket</li>
        //                 <li>Maximizing sunlight in small spaces</li>
        //                 <li>DIY vertical planters</li>
        //             </ul>
        //         </div>
        //     </section>
        //     {/* Section: Gardener Profile 2 */}
        //     <section className="flex flex-col md:flex-row gap-6 items-center bg-green-50 p-6 rounded-lg shadow-md mt-8">
        //         <img
        //             src="https://i.ibb.co/PGBRWYDW/DSC-0076-1024x675.jpg"
        //             alt="Gardener 3"
        //             className="w-full md:w-1/3 rounded-lg shadow-lg"
        //         />
        //         <div>
        //             <h2 className="text-3xl font-semibold text-green-800">Shoma – Rooftop Vegetable Expert</h2>
        //             <p className="mt-2 text-green-700">
        //                 Shoma transformed her building’s rooftop into a productive urban farm. She helps families grow vegetables like tomatoes, eggplants, and beans without chemicals.
        //             </p>
        //             <ul className="mt-3 list-disc list-inside text-green-700">
        //                 <li>Organic fertilizer recipes using kitchen waste</li>
        //                 <li>Drip irrigation setup for rooftop gardens</li>
        //                 <li>Managing rooftop microclimates for better yield</li>
        //             </ul>
        //         </div>
        //     </section>


        //     {/* Section: Gardener Profile 3 */}
        //     <section className="flex flex-col md:flex-row gap-6 items-center bg-green-100 p-6 rounded-lg shadow-md">
        //         <img src="https://i.ibb.co/t7g0nPd/79c40d9ffbac4f3b626ed8bb646b9b04.jpg" alt="Gardener 2" className="w-full md:w-1/3 rounded-lg shadow-lg" />
        //         <div>
        //             <h2 className="text-3xl font-semibold text-green-800">Rahim - Community Garden Leader</h2>
        //             <p className="mt-2 text-green-700">
        //                 Rahim organizes weekly workshops in a community garden, helping children and adults learn organic
        //                 farming, plant nutrition, and sustainability practices.
        //             </p>
        //             <ul className="mt-3 list-disc list-inside text-green-700">
        //                 <li>Companion planting techniques</li>
        //                 <li>Organic pest control</li>
        //                 <li>How to read seed packets</li>
        //             </ul>
        //         </div>
        //     </section>

        //     {/* Section: Gardening Tips from Experts */}
        //     <section className="bg-white p-6 rounded-lg shadow-md">
        //         <h2 className="text-3xl font-bold text-green-900 mb-4">🌱 Quick Tips from Our Gardeners</h2>
        //         <ul className="list-disc list-inside text-green-700 space-y-1">
        //             <li>Water early in the morning to reduce evaporation and fungal growth.</li>
        //             <li>Use mulch to retain soil moisture and suppress weeds.</li>
        //             <li>Rotate crops seasonally to maintain healthy soil.</li>
        //             <li>Observe your plants daily to spot pests or diseases early.</li>
        //         </ul>
        //     </section>

        //     {/* Section: Sustainable Gardening Practices */}
        //     <section className="bg-green-50 p-6 rounded-lg shadow-md">
        //         <h2 className="text-3xl font-bold text-green-900 mb-4">🌍 Sustainable Gardening Practices</h2>
        //         <p className="text-green-800 mb-3">
        //             Learn how gardeners are helping the planet through eco-friendly gardening.
        //         </p>
        //         <ul className="list-disc list-inside text-green-700 space-y-1">
        //             <li>Use rainwater collection barrels to save water</li>
        //             <li>Plant native species to support local biodiversity</li>
        //             <li>Create bee and butterfly-friendly zones with flowering herbs</li>
        //             <li>Avoid chemical fertilizers and pesticides</li>
        //         </ul>
        //     </section>

        //     {/* Section: Seasonal Gardening Guide */}
        //     <section className="bg-white p-6 rounded-lg shadow-md">
        //         <h2 className="text-3xl font-bold text-green-900 mb-4">📅 Seasonal Gardening Guide</h2>
        //         <p className="text-green-800 mb-3">
        //             Plan your garden according to the seasons and get the most from your efforts.
        //         </p>
        //         <ul className="list-disc list-inside text-green-700 space-y-1">
        //             <li><strong>Spring:</strong> Start seeds indoors, prep soil, plant leafy greens</li>
        //             <li><strong>Summer:</strong> Maintain growth, harvest herbs and vegetables</li>
        //             <li><strong>Autumn:</strong> Collect seeds, compost leaves, plant garlic/onions</li>
        //             <li><strong>Winter:</strong> Mulch beds, build compost, plan for next season</li>
        //         </ul>
        //     </section>
        //     {/* Section: Companion Planting Insights */}
        //     <section className="bg-green-50 p-6 rounded-lg shadow-md">
        //         <h2 className="text-3xl font-bold text-green-900 mb-4">🌸 Companion Planting Insights</h2>
        //         <p className="text-green-800 mb-3">
        //             Discover which plants grow better together and protect each other from pests naturally.
        //         </p>
        //         <ul className="list-disc list-inside text-green-700 space-y-1">
        //             <li>Basil improves the flavor of tomatoes and repels insects</li>
        //             <li>Marigolds deter nematodes and attract pollinators</li>
        //             <li>Carrots and onions grow well together, masking each other's scent from pests</li>
        //             <li>Keep beans away from onions—they compete for nutrients</li>
        //         </ul>
        //     </section>

        //     {/* Section: Indoor Gardening Tips */}
        //     <section className="bg-white p-6 rounded-lg shadow-md">
        //         <h2 className="text-3xl font-bold text-green-900 mb-4">🏡 Indoor Gardening Tips</h2>
        //         <p className="text-green-800 mb-3">
        //             No yard? No problem! Grow herbs and veggies right in your kitchen or window sill.
        //         </p>
        //         <ul className="list-disc list-inside text-green-700 space-y-1">
        //             <li>Use south-facing windows for maximum sunlight</li>
        //             <li>Choose compact varieties like dwarf tomatoes and microgreens</li>
        //             <li>Water less but more often—indoor soil dries differently</li>
        //             <li>Rotate pots weekly so all sides of the plant get light</li>
        //         </ul>
        //     </section>


        // </div>
    );
};

export default ExploreGardeners;
