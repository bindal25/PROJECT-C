import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function HostelOfficeDashboard() {
  const { user, logout, getPendingGatepassLeaves } = useAuth()
  const navigate = useNavigate()
  const [pendingLeaves, setPendingLeaves] = useState([])

  useEffect(() => {
    const pending = getPendingGatepassLeaves()
    const sorted = pending.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    setPendingLeaves(sorted)
  }, [getPendingGatepassLeaves])

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  const handleViewDetails = (leaveId) => {
    navigate(`/hostel/leave-details/${leaveId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-indigo-600">RGIPT Leave Management</div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">
                <strong>Hostel Office</strong>
              </span>
              <div className="flex gap-2">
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
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Hostel Office Dashboard</h1>
            <p className="text-gray-600">
              Generate gatepasses for approved leave applications
            </p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {pendingLeaves.length}
              </div>
              <div className="text-gray-600">Pending Gatepass Generation</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-indigo-600 mb-2">
                {new Set(pendingLeaves.map((l) => l.studentId)).size}
              </div>
              <div className="text-gray-600">Students Awaiting Gatepass</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 flex items-center justify-center">
              <p className="text-gray-600 text-sm text-center">
                Click on any leave to generate gatepass
              </p>
            </div>
          </div>

          {/* Pending Leaves List */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Approved Leaves - Pending Gatepass
            </h2>

            {pendingLeaves.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No Pending Leaves</h3>
                <p className="text-gray-600">All approved leaves have gatepasses generated.</p>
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
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                            Approved - Pending Gatepass
                          </span>
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-semibold">
                            {leave.department}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                          <div>
                            <strong>Student:</strong> {leave.studentName || 'N/A'} ({leave.studentId}
                            )
                          </div>
                          <div>
                            <strong>Email:</strong> {leave.contactEmail || 'N/A'}
                          </div>
                          <div>
                            <strong>Dates:</strong>{' '}
                            {new Date(leave.fromDate).toLocaleDateString()} to{' '}
                            {new Date(leave.toDate).toLocaleDateString()}
                          </div>
                          <div>
                            <strong>Academic Approved:</strong>{' '}
                            {leave.approvedBy || 'N/A'}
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
                        Generate Gatepass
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

export default HostelOfficeDashboard

