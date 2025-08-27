import React, { useState } from 'react';

const SignUp = () => {
    const [userType, setUserType] = useState('commuter');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        commuteType: '',
        businessName: '',
        businessType: '',
        address: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (userType === 'commuter' && !formData.commuteType) {
            newErrors.commuteType = 'Please select your commute type';
        }

        if (userType === 'business') {
            if (!formData.businessName) newErrors.businessName = 'Business name is required';
            if (!formData.businessType) newErrors.businessType = 'Business type is required';
            if (!formData.address) newErrors.address = 'Address is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            setIsSubmitting(true);
            // Simulate API call
            setTimeout(() => {
                alert(userType === 'commuter'
                    ? 'Commuter account created successfully!'
                    : 'Business account created successfully!');
                setIsSubmitting(false);
            }, 1500);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center">
                        <i className="fas fa-route text-blue-500 text-4xl mr-2"></i>
                        <span className="text-3xl font-bold text-gray-800">Commute Buddy</span>
                    </div>
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                        Create your account
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Join thousands of commuters and businesses transforming the daily commute experience
                    </p>
                </div>

                <div className="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
                    {/* User Type Selector */}
                    <div className="mb-8">
                        <div className="flex bg-gray-100 p-1 rounded-lg">
                            <button
                                type="button"
                                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium ${userType === 'commuter' ? 'bg-white shadow text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                                onClick={() => setUserType('commuter')}
                            >
                                <i className={`fas fa-user ${userType === 'commuter' ? 'text-blue-500' : 'text-gray-400'} mr-2`}></i>
                                I'm a Commuter
                            </button>
                            <button
                                type="button"
                                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium ${userType === 'business' ? 'bg-white shadow text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                                onClick={() => setUserType('business')}
                            >
                                <i className={`fas fa-store ${userType === 'business' ? 'text-blue-500' : 'text-gray-400'} mr-2`}></i>
                                I'm a Business
                            </button>
                        </div>
                    </div>

                    <form className="mb-0 space-y-6" onSubmit={handleSubmit}>
                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                {userType === 'commuter' ? 'Full Name' : 'Contact Name'}
                            </label>
                            <div className="mt-1">
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className={`w-full border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                />
                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                            </div>
                        </div>

                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email address
                            </label>
                            <div className="mt-1">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`w-full border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                />
                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                            </div>
                        </div>

                        {/* Business Fields (only shown for business type) */}
                        {userType === 'business' && (
                            <>
                                <div>
                                    <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">
                                        Business Name
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            id="businessName"
                                            name="businessName"
                                            type="text"
                                            value={formData.businessName}
                                            onChange={handleInputChange}
                                            className={`w-full border ${errors.businessName ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                        />
                                        {errors.businessName && <p className="mt-1 text-sm text-red-600">{errors.businessName}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="businessType" className="block text-sm font-medium text-gray-700">
                                        Business Type
                                    </label>
                                    <div className="mt-1">
                                        <select
                                            id="businessType"
                                            name="businessType"
                                            value={formData.businessType}
                                            onChange={handleInputChange}
                                            className={`w-full border ${errors.businessType ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                        >
                                            <option value="">Select business type</option>
                                            <option value="restaurant">Restaurant/Cafe</option>
                                            <option value="retail">Retail Store</option>
                                            <option value="service">Service Provider</option>
                                            <option value="other">Other</option>
                                        </select>
                                        {errors.businessType && <p className="mt-1 text-sm text-red-600">{errors.businessType}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                                        Business Address
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            id="address"
                                            name="address"
                                            type="text"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className={`w-full border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                        />
                                        {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Commute Type Field (only shown for commuter type) */}
                        {userType === 'commuter' && (
                            <div>
                                <label htmlFor="commuteType" className="block text-sm font-medium text-gray-700">
                                    Primary Commute Method
                                </label>
                                <div className="mt-1">
                                    <select
                                        id="commuteType"
                                        name="commuteType"
                                        value={formData.commuteType}
                                        onChange={handleInputChange}
                                        className={`w-full border ${errors.commuteType ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                    >
                                        <option value="">Select your commute method</option>
                                        <option value="car">Car</option>
                                        <option value="public-transport">Public Transport</option>
                                        <option value="bicycle">Bicycle</option>
                                        <option value="walk">Walk</option>
                                        <option value="mixed">Mixed</option>
                                    </select>
                                    {errors.commuteType && <p className="mt-1 text-sm text-red-600">{errors.commuteType}</p>}
                                </div>
                            </div>
                        )}

                        {/* Password Field */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className={`w-full border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                />
                                {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                            </div>
                        </div>

                        {/* Confirm Password Field */}
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                                Confirm Password
                            </label>
                            <div className="mt-1">
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    className={`w-full border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                />
                                {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>}
                            </div>
                        </div>

                        {/* Terms and Conditions */}
                        <div className="flex items-center">
                            <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label htmlFor="terms" className="ml-2 block text-sm text-gray-900">
                                I agree to the <a href="#" className="text-blue-600 hover:text-blue-500">Terms of Service</a> and <a href="#" className="text-blue-600 hover:text-blue-500">Privacy Policy</a>
                            </label>
                        </div>

                        {/* Submit Button */}
                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-75"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Creating account...
                                    </>
                                ) : (
                                    `Create ${userType === 'commuter' ? 'Commuter' : 'Business'} Account`
                                )}
                            </button>
                        </div>

                        {/* Divider */}
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Or continue with</span>
                            </div>
                        </div>

                        {/* Social Sign In Options */}
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                            >
                                <i className="fab fa-google text-red-500 mr-2"></i>
                                Google
                            </button>
                            <button
                                type="button"
                                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                            >
                                <i className="fab fa-facebook text-blue-600 mr-2"></i>
                                Facebook
                            </button>
                        </div>

                        {/* Login Link */}
                        <div className="text-center">
                            <p className="text-sm text-gray-600">
                                Already have an account?{' '}
                                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                                    Sign in
                                </a>
                            </p>
                        </div>
                    </form>
                </div>

                {/* Benefits Section */}
                <div className="mt-8 bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Why join Commute Buddy?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                    <i className="fas fa-route text-blue-500"></i>
                                </div>
                            </div>
                            <div className="ml-3">
                                <h4 className="text-sm font-medium text-gray-900">Optimized Routes</h4>
                                <p className="mt-1 text-sm text-gray-500">Save time with real-time route optimization</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                    <i className="fas fa-users text-green-500"></i>
                                </div>
                            </div>
                            <div className="ml-3">
                                <h4 className="text-sm font-medium text-gray-900">Community</h4>
                                <p className="mt-1 text-sm text-gray-500">Connect with fellow commuters</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                                    <i className="fas fa-tags text-yellow-500"></i>
                                </div>
                            </div>
                            <div className="ml-3">
                                <h4 className="text-sm font-medium text-gray-900">Exclusive Deals</h4>
                                <p className="mt-1 text-sm text-gray-500">Enjoy discounts from local businesses</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;