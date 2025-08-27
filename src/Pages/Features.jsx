import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'

const Features = () => {
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Your All-in-One Commuting Solution</h2>
                    <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Commute Buddy turns your daily grind into an enjoyable and efficient experience.</p>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
                        <div className="w-full md:w-1/2">
                            <div className="bg-blue-100 h-64 rounded-xl flex items-center justify-center">
                                <i className="fas fa-route text-blue-500 text-6xl"></i>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Real-time Route Optimization</h3>
                            <p className="text-gray-600 mb-4">Our advanced algorithm analyzes traffic patterns, public transport schedules, and real-time incidents to provide you with the fastest and most efficient route.</p>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Live traffic updates and alternative routes</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Public transport integration with real-time schedules</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Personalized route suggestions based on your preferences</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-10 mb-16">
                        <div className="w-full md:w-1/2">
                            <div className="bg-green-100 h-64 rounded-xl flex items-center justify-center">
                                <i className="fas fa-users text-green-500 text-6xl"></i>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Social Connectivity</h3>
                            <p className="text-gray-600 mb-4">Connect with fellow commuters, share experiences, and make your travel time more enjoyable and productive.</p>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Find and connect with commuters on your route</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Create or join commuting groups for carpooling</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Share real-time updates and alerts with your network</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                        <div className="w-full md:w-1/2">
                            <div className="bg-yellow-100 h-64 rounded-xl flex items-center justify-center">
                                <i className="fas fa-store text-yellow-500 text-6xl"></i>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Local Business Partnerships</h3>
                            <p className="text-gray-600 mb-4">Enjoy exclusive discounts and offers from local businesses along your commute route.</p>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Personalized offers based on your route and preferences</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Support local businesses while saving money</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                                    <span>Easy redemption through the app</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Features