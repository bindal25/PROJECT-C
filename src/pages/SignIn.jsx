import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function SignIn() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState('')
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })

  const loginOptions = [
    { id: 'student', label: 'Student Login', icon: '🎓' },
    { id: 'academic', label: 'Academic Office Login', icon: '📚' },
    { id: 'hostel', label: 'Hostel Office Login', icon: '🏠' },
    { id: 'gate', label: 'Gate Office Login', icon: '🚪' },
    { id: 'department', label: 'Department Login', icon: '🏛️' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle login logic here
    console.log('Login attempt:', { role: selectedRole, ...formData })
    
    if (selectedRole === 'student') {
      // Check if user is registered
      const registeredUser = localStorage.getItem('registeredUser')
      if (registeredUser) {
        const userData = JSON.parse(registeredUser)
        // Verify credentials (in real app, this would be API call)
        if (userData.email === formData.username || userData.studentId === formData.username) {
          login(userData)
          navigate('/student/dashboard')
          return
        }
      }
      
      // For demo purposes, create a mock user if not registered
      // In real app, this would be an API call
      const mockUser = {
        studentId: formData.username,
        fullName: 'Student User',
        email: formData.username,
        department: 'Computer Science & Engineering',
        year: '3rd Year',
        role: 'student',
      }
      login(mockUser)
      navigate('/student/dashboard')
    } else if (selectedRole === 'department') {
      // Department login - for demo, create mock department user
      // In real app, this would verify credentials from backend
      const departmentUser = {
        name: formData.username,
        email: formData.username,
        department: 'Computer Science & Engineering', // In real app, get from user profile
        role: 'department',
      }
      login(departmentUser)
      navigate('/department/dashboard')
    } else if (selectedRole === 'academic') {
      // Academic Office login
      const academicUser = {
        name: formData.username,
        email: formData.username,
        role: 'academic',
      }
      login(academicUser)
      navigate('/academic/dashboard')
    } else if (selectedRole === 'hostel') {
      // Hostel Office login
      const hostelUser = {
        name: formData.username,
        email: formData.username,
        role: 'hostel',
      }
      login(hostelUser)
      navigate('/hostel/dashboard')
    } else if (selectedRole === 'gate') {
      // Gate Office login
      const gateUser = {
        name: formData.username,
        email: formData.username,
        role: 'gate',
      }
      login(gateUser)
      navigate('/gate/dashboard')
    } else {
      // For other roles, show alert (can be extended later)
      alert(`Login as ${loginOptions.find(opt => opt.id === selectedRole)?.label}`)
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-800">
            RGIPT Leave Management
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mt-4">Sign In</h1>
          <p className="text-gray-600 mt-2">Select your login type and enter your credentials</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* Login Type Selection */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-4">
              Select Login Type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {loginOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedRole(option.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedRole === option.id
                      ? 'border-indigo-600 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{option.icon}</div>
                  <div className="font-semibold text-gray-800">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Login Form */}
          {selectedRole && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
                <p className="text-indigo-800 font-semibold">
                  Selected: {loginOptions.find(opt => opt.id === selectedRole)?.label}
                </p>
              </div>

              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                  Username / Email
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  placeholder="Enter your username or email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <Link to="#" className="text-sm text-indigo-600 hover:text-indigo-800">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition text-lg"
              >
                Sign In
              </button>
            </form>
          )}

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="text-indigo-600 hover:text-indigo-800 font-semibold">
                Register as Student
              </Link>
            </p>
          </div>

          {/* Back to Home */}
          <div className="mt-4 text-center">
            <Link to="/" className="text-gray-600 hover:text-gray-800 text-sm">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignIn

