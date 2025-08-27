import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'

const Pricing = () => {
    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Choose Your Plan</h2>
                    <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Select the option that works best for your commuting needs.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="bg-white p-8 rounded-xl border-2 border-gray-200">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Free Plan</h3>
                            <p className="text-gray-600 mb-6">Basic features for occasional commuters</p>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-800">$0</span>
                                <span className="text-gray-600">/month</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Basic route optimization</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Limited social features</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Occasional local business offers</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Basic support</span>
                                </li>
                            </ul>
                            <button className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg font-medium">Current Plan</button>
                        </div>

                        <div className="bg-white p-8 rounded-xl border-2 border-blue-500 shadow-lg relative">
                            <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 rounded-bl-lg rounded-tr-lg font-medium">
                                Popular
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Premium Plan</h3>
                            <p className="text-gray-600 mb-6">For daily commuters who want the best experience</p>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-800">$5</span>
                                <span className="text-gray-600">/month</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Advanced real-time route optimization</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Full social features and carpool matching</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Exclusive local business discounts</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fas fa-check text-green-500 mt-1 mr-3"></i>
                                    <span>Ad-free experience & priority support</span>
                                </li>
                            </ul>
                            <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition">Upgrade Now</button>
                        </div>
                    </div>

                    <div className="mt-16 bg-white p-8 rounded-xl">
                        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">For Local Businesses</h3>
                        <div className="bg-blue-50 p-6 rounded-lg">
                            <div className="text-center mb-6">
                                <span className="text-4xl font-bold text-gray-800">$100</span>
                                <span className="text-gray-600">/month</span>
                            </div>
                            <p className="text-center text-gray-600 mb-6">Promote your business to commuters in your area</p>
                            <ul className="space-y-3 max-w-2xl mx-auto">
                                <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Featured listing in app</li>
                                <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Targeted promotions to nearby commuters</li>
                                <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Analytics dashboard</li>
                                <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Dedicated support</li>
                            </ul>
                            <button className="mt-6 bg-green-500 text-white px-6 py-3 rounded-lg font-medium mx-auto block hover:bg-green-600 transition">Business Sign Up</button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default Pricing