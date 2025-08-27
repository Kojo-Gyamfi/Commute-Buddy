import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';


// Home Page Component
const Home = () => {
    const [menuOpen, setMenuOpen] = useState(false); // Add state for menu toggle

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
                {/* Navigation */
                <nav className="bg-white shadow-md py-4">
                    <div className="container mx-auto px-4 flex justify-between items-center">
                        <div className="flex items-center">
                            <i className="fas fa-route text-blue-500 text-2xl mr-2"></i>
                            <span className="text-xl font-bold text-gray-800">Commute Buddy</span>
                        </div>
                        <div className="hidden md:flex space-x-8">
                            <Link to="./" className="text-gray-600 hover:text-blue-500">Home</Link>
                            <Link to="./Features" className="text-gray-600 hover:text-blue-500">Features</Link>
                            <Link to="./Social" className="text-gray-600 hover:text-blue-500">Social</Link>
                            <Link to="./pricing" className="text-gray-600 hover:text-blue-500">Pricing</Link>
                            <Link to="./business" className="text-gray-600 hover:text-blue-500">Businesses</Link>
                        </div>
                        <div className="hidden md:block">
                            <Link to="./signup">
                                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition">Sign Up</button>
                            </Link>
                        </div>
                        <div className="md:hidden">
                            <button className="text-gray-600 hover:text-blue-500 focus:outline-none" onClick={() => setMenuOpen(!menuOpen)}>
                                <i className="fas fa-bars text-2xl"></i>
                            </button>
                        </div>
                    </div>
                    {menuOpen && (
                        <div className="md:hidden bg-white shadow-md">
                            <div className="flex flex-col items-center space-y-4 px-4 py-4">
                                <Link to="./" className="text-gray-600 hover:text-blue-500">Home</Link>
                                <Link to="./Features" className="text-gray-600 hover:text-blue-500">Features</Link>
                                <Link to="./Social" className="text-gray-600 hover:text-blue-500">Social</Link>
                                <Link to="./pricing" className="text-gray-600 hover:text-blue-500">Pricing</Link>
                                <Link to="./business" className="text-gray-600 hover:text-blue-500">Businesses</Link>
                                <Link to="./signup">
                                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition">Sign Up</button>
                                </Link>
                            </div>
                        </div>
                    )}
                </nav>}

            
                {/* Hero Section */}
                <div className="container mx-auto px-4 py-16 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">Transform Your Daily Commute</h1>
                    <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-xl mx-auto">Optimize your routes, connect with fellow commuters, and enjoy exclusive discounts from local businesses.</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="./signup">
                            <button className="bg-blue-500 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-blue-600 transition">Get Started</button>
                        </Link>

                        <Link to="./Features">
                            <button className="bg-white border-2 border-blue-500 text-blue-500 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition">Learn More</button>
                        </Link>
                    </div>
                </div>

                {/* Problem Section */}
                <div className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-12">Daily Commuting Frustrations</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                            <div className="bg-gray-50 p-6 rounded-xl text-center">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fas fa-traffic-light text-xl sm:text-2xl"></i>
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold mb-3">Traffic Jams</h3>
                                <p className="text-gray-600 text-sm sm:text-base">Wasting precious time stuck in traffic with no alternatives.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl text-center">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-yellow-100 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fas fa-bus text-xl sm:text-2xl"></i>
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold mb-3">Unreliable Schedules</h3>
                                <p className="text-gray-600 text-sm sm:text-base">Public transport that doesn't arrive on time, making you late.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl text-center">
                                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fas fa-users text-xl sm:text-2xl"></i>
                                </div>
                                <h3 className="text-lg sm:text-xl font-semibold mb-3">Lack of Community</h3>
                                <p className="text-gray-600 text-sm sm:text-base">Missing opportunities to connect with fellow commuters.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};
export default Home;