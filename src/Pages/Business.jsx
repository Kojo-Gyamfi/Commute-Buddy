import React, { useState } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';

const Businesses = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const businessCategories = [
        { id: 'all', name: 'All Businesses' },
        { id: 'food', name: 'Food & Drink' },
        { id: 'retail', name: 'Retail' },
        { id: 'services', name: 'Services' }
    ];

    const businesses = [
        {
            id: 1,
            name: 'Morning Brew Cafe',
            category: 'food',
            discount: '15% OFF',
            description: 'Start your day with a premium coffee and pastry on your way to work.',
            location: '2 min from Metro Station',
            rating: 4.7
        },
        {
            id: 2,
            name: 'Green Market',
            category: 'retail',
            discount: '10% OFF',
            description: 'Pick up fresh groceries on your way home with exclusive discounts.',
            location: 'On your bus route',
            rating: 4.5
        },
        {
            id: 3,
            name: 'Pasta Paradise',
            category: 'food',
            discount: '1+1 FREE',
            description: 'Enjoy a delicious Italian meal after work with our buy-one-get-one-free offer.',
            location: '5 min from Central Station',
            rating: 4.8
        },
        {
            id: 4,
            name: 'Quick Clean Laundry',
            category: 'services',
            discount: '20% OFF',
            description: 'Drop off your laundry on your way to work and pick it up on your way home.',
            location: 'Next to Main Bus Stop',
            rating: 4.6
        },
        {
            id: 5,
            name: 'Book Nook',
            category: 'retail',
            discount: 'Buy 2 Get 1 FREE',
            description: 'Find your next read with our special offer for Commute Buddy users.',
            location: 'Inside Central Station',
            rating: 4.9
        },
        {
            id: 6,
            name: 'Fit & Go Gym',
            category: 'services',
            discount: '1 Week FREE',
            description: 'Work out before or after your commute with our free trial offer.',
            location: 'Across from Metro Station',
            rating: 4.4
        }
    ];

    const filteredBusinesses = activeCategory === 'all'
        ? businesses
        : businesses.filter(business => business.category === activeCategory);

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Discover Local Businesses</h2>
                    <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Enjoy exclusive deals from businesses along your commute route.</p>

                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {businessCategories.map(category => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-4 py-2 rounded-full ${activeCategory === category.id ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 border border-gray-300'}`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>

                    {/* Business Listings */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredBusinesses.map(business => (
                            <div key={business.id} className="bg-white rounded-xl shadow-md overflow-hidden transition hover:shadow-lg">
                                <div className="h-48 bg-blue-100 flex items-center justify-center">
                                    <i className={`fas ${business.category === 'food' ? 'fa-utensils' : business.category === 'retail' ? 'fa-shopping-bag' : 'fa-concierge-bell'} text-blue-500 text-5xl`}></i>
                                </div>
                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-3">
                                        <h3 className="text-xl font-semibold">{business.name}</h3>
                                        <span className="bg-green-100 text-green-700 text-sm px-2 py-1 rounded">{business.discount}</span>
                                    </div>
                                    <div className="flex items-center mb-3">
                                        {[...Array(5)].map((_, i) => (
                                            <i
                                                key={i}
                                                className={`fas fa-star ${i < Math.floor(business.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                            ></i>
                                        ))}
                                        <span className="text-gray-500 ml-2">{business.rating}</span>
                                    </div>
                                    <p className="text-gray-600 mb-4">{business.description}</p>
                                    <div className="flex items-center text-gray-500 mb-4">
                                        <i className="fas fa-map-marker-alt mr-2"></i>
                                        <span>{business.location}</span>
                                    </div>
                                    <button className="w-full bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition">
                                        View Offer
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Business Sign Up CTA */}
                    <div className="mt-16 bg-blue-50 p-8 rounded-xl">
                        <div className="max-w-4xl mx-auto text-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Are you a local business?</h3>
                            <p className="text-gray-600 mb-6">Join our network and reach thousands of commuters in your area. Increase foot traffic and build customer loyalty with targeted promotions.</p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <div className="bg-white p-4 rounded-lg">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <i className="fas fa-users"></i>
                                    </div>
                                    <h4 className="font-semibold">Reach Commuters</h4>
                                    <p className="text-sm text-gray-600">Target customers based on their commute routes</p>
                                </div>
                                <div className="bg-white p-4 rounded-lg">
                                    <div className="w-12 h-12 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <i className="fas fa-chart-line"></i>
                                    </div>
                                    <h4 className="font-semibold">Increase Sales</h4>
                                    <p className="text-sm text-gray-600">Boost traffic during off-peak hours</p>
                                </div>
                                <div className="bg-white p-4 rounded-lg">
                                    <div className="w-12 h-12 bg-purple-100 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <i className="fas fa-analytics"></i>
                                    </div>
                                    <h4 className="font-semibold">Track Performance</h4>
                                    <p className="text-sm text-gray-600">Monitor campaign effectiveness with our dashboard</p>
                                </div>
                            </div>
                            <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition">
                                Sign Up Your Business
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};
export default Businesses;
