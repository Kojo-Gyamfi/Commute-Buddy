import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-route text-blue-400 text-2xl mr-2"></i>
                            <span className="text-xl font-bold">Commute Buddy</span>
                        </div>
                        <p className="text-gray-400">Transforming daily commutes into seamless, enjoyable experiences.</p>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-facebook-f text-lg"></i></a>
                            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-twitter text-lg"></i></a>
                            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-instagram text-lg"></i></a>
                            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-linkedin-in text-lg"></i></a>
                        </div>
                        <div className="mt-6">
                            <p className="text-gray-400 mb-2">Download the app:</p>
                            <div className="flex space-x-2">
                                <button className="bg-gray-700 hover:bg-gray-600 h-10 px-4 rounded flex items-center justify-center">
                                    <i className="fab fa-apple mr-2"></i>
                                    <span>App Store</span>
                                </button>
                                <button className="bg-gray-700 hover:bg-gray-600 h-10 px-4 rounded flex items-center justify-center">
                                    <i className="fab fa-google-play mr-2"></i>
                                    <span>Play Store</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-10 pt-6 text-center">
                    <p className="text-gray-400">© 2025 Commute Buddy. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer