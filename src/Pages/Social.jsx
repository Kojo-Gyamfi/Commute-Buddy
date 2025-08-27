import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'


const Social = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Connect with Fellow Commuters</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Build your commuting community and make every journey social.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-xl transition hover:shadow-lg">
              <div className="w-14 h-14 bg-blue-100 text-blue-500 rounded-xl flex items-center justify-center mb-4">
                <i className="fas fa-user-friends text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Commuter Groups</h3>
              <p className="text-gray-600">Join or create groups based on your route, interests, or mode of transport.</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl transition hover:shadow-lg">
              <div className="w-14 h-14 bg-green-100 text-green-500 rounded-xl flex items-center justify-center mb-4">
                <i className="fas fa-car text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Carpool Matching</h3>
              <p className="text-gray-600">Find compatible carpool partners to share rides and reduce costs.</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl transition hover:shadow-lg">
              <div className="w-14 h-14 bg-purple-100 text-purple-500 rounded-xl flex items-center justify-center mb-4">
                <i className="fas fa-comments text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-time Chat</h3>
              <p className="text-gray-600">Communicate with your commuting network during your journey.</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl transition hover:shadow-lg">
              <div className="w-14 h-14 bg-yellow-100 text-yellow-500 rounded-xl flex items-center justify-center mb-4">
                <i className="fas fa-bell text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Alerts & Updates</h3>
              <p className="text-gray-600">Share and receive important updates about your commute route.</p>
            </div>
          </div>

          <div className="mt-16 bg-blue-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">Join the Commute Buddy Community</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 bg-white p-6 rounded-lg shadow">
                <h4 className="text-lg font-semibold mb-3">For Commuters</h4>
                <ul className="space-y-2">
                  <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Find travel companions</li>
                  <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Share real-time updates</li>
                  <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Get exclusive deals</li>
                </ul>
                <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg w-full">Sign Up as Commuter</button>
              </div>

              <div className="flex-1 bg-white p-6 rounded-lg shadow">
                <h4 className="text-lg font-semibold mb-3">For Businesses</h4>
                <ul className="space-y-2">
                  <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Reach local commuters</li>
                  <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Offer targeted promotions</li>
                  <li className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> Increase customer traffic</li>
                </ul>
                <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg w-full">Sign Up as Business</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Social