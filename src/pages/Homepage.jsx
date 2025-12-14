import React from 'react'
import { Link } from 'react-router-dom'

function Homepage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-indigo-600">
              RGIPT Leave Management
            </div>
            <div className="flex gap-4">
              <Link
                to="/signin"
                className="px-4 py-2 text-indigo-600 hover:text-indigo-800 font-semibold transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              Automatic Leave Approval System
            </h1>
            <h2 className="text-3xl font-semibold text-indigo-600 mb-6">
              Rajiv Gandhi Institute of Petroleum Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Streamline your leave requests with our automated approval system.
              Fast, efficient, and user-friendly.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Fast Processing
              </h3>
              <p className="text-gray-600">
                Get your leave requests approved quickly with automated workflows.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Secure Access
              </h3>
              <p className="text-gray-600">
                Multiple login options with secure authentication for all users.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Easy to Use
              </h3>
              <p className="text-gray-600">
                Intuitive interface designed for seamless user experience.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-white rounded-lg shadow-xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6">
              Sign in to access your account or register as a new student.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/signin"
                className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition text-lg"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-8 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold transition text-lg"
              >
                Register as Student
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 RGIPT Leave Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Homepage



