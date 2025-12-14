import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function DepartmentDashboard() {
  const { user, logout, getLeavesByDepartment, allLeaves } = useAuth()
  const navigate = useNavigate()
  const [pendingLeaves, setPendingLeaves] = useState([])

  useEffect(() => {
    if (user && user.department) {
      const allDeptLeaves = getLeavesByDepartment(user.department)
      const pending = allDeptLeaves
        .filter((leave) => leave.status === 'Pending')
        .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
      setPendingLeaves(pending)
    }
  }, [user, getLeavesByDepartment, allLeaves])

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  const handleViewDetails = (leaveId) => {
    navigate(`/department/leave-details/${leaveId}`)
  }

  // Get unique students from pending leaves
  const uniqueStudents = new Set(pendingLeaves.map((leave) => leave.studentId))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-indigo-600">RGIPT Leave Management</div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">
                Department: <strong>{user?.department}</strong>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate('/department/history')}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
                >
                  History
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold transition"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Department Office Dashboard</h1>
            <p className="text-gray-600">
              Manage leave applications from students in your department
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-yellow-600 mb-2">
                {pendingLeaves.length}
              </div>
              <div className="text-gray-600">Pending Leaves</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-indigo-600 mb-2">
                {uniqueStudents.size}
              </div>
              <div className="text-gray-600">Students with Pending Leaves</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <button
                onClick={() => navigate('/department/history')}
                className="text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                View Approval History →
              </button>
            </div>
          </div>

          {/* Pending Leaves List */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Pending Leave Applications</h2>

            {pendingLeaves.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No Pending Leaves</h3>
                <p className="text-gray-600">All leave applications have been processed.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingLeaves.map((leave) => (
                  <div
                    key={leave.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer"
                    onClick={() => handleViewDetails(leave.id)}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-gray-800">{leave.destination}</h3>
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold">
                            Pending
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                          <div>
                            <strong>Student:</strong> {leave.studentName || 'N/A'}
                          </div>
                          <div>
                            <strong>Student ID:</strong> {leave.studentId}
                          </div>
                          <div>
                            <strong>Email:</strong>{' '}
                            {leave.contactEmail || leave.studentEmail || 'N/A'}
                          </div>
                          <div>
                            <strong>Dates:</strong>{' '}
                            {new Date(leave.fromDate).toLocaleDateString()} to{' '}
                            {new Date(leave.toDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleViewDetails(leave.id)
                        }}
                        className="mt-4 md:mt-0 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DepartmentDashboard


