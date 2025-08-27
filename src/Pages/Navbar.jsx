import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false); // State for mobile menu toggle

    return (
        <nav className="bg-white shadow-md py-4">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div className="flex items-center">
                    <i className="fas fa-route text-blue-500 text-2xl mr-2"></i>
                    <span className="text-xl font-bold text-gray-800">Commute Buddy</span>
                </div>
                <div className="hidden md:flex space-x-8">
                    <button onClick={() => navigate('/')} className="text-gray-600 hover:text-blue-500">Home</button>
                    <button onClick={() => navigate('/Features')} className="text-gray-600 hover:text-blue-500">Features</button>
                    <button onClick={() => navigate('/Social')} className="text-gray-600 hover:text-blue-500">Social</button>
                    <button onClick={() => navigate('/pricing')} className="text-gray-600 hover:text-blue-500">Pricing</button>
                    <button onClick={() => navigate('/business')} className="text-gray-600 hover:text-blue-500">Businesses</button>
                </div>
                <div className="hidden md:block">
                    <button onClick={() => navigate('/signup')} className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition">
                        Sign Up
                    </button>
                </div>
                <div className="md:hidden">
                    <button
                        className="text-gray-600 hover:text-blue-500 focus:outline-none"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle mobile menu"
                    >
                        <i className="fas fa-bars text-2xl"></i>
                    </button>
                </div>
            </div>
            {menuOpen && (
                <div className="md:hidden bg-white shadow-md">
                    <div className="flex flex-col space-y-4 px-4 py-4">
                        <button onClick={() => navigate('/')} className="text-gray-600 hover:text-blue-500">Home</button>
                        <button onClick={() => navigate('/Features')} className="text-gray-600 hover:text-blue-500">Features</button>
                        <button onClick={() => navigate('/Social')} className="text-gray-600 hover:text-blue-500">Social</button>
                        <button onClick={() => navigate('/pricing')} className="text-gray-600 hover:text-blue-500">Pricing</button>
                        <button onClick={() => navigate('/business')} className="text-gray-600 hover:text-blue-500">Businesses</button>
                        <button onClick={() => navigate('/signup')} className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition">
                            Sign Up
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;