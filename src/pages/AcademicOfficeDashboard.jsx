import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AcademicOfficeDashboard() {
  const { user, logout, getPendingAcademicOfficeLeaves, getAcademicOfficeStatsByDepartment } =
    useAuth()
  const navigate = useNavigate()
  const [pendingLeaves, setPendingLeaves] = useState([])
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [departmentStats, setDepartmentStats] = useState([])

  const departments = [
    'All',
    'Computer Science & Engineering',
    'Mathematics and Computing',
    'Electronics and Electrical',
    'Petroleum',
    'Chemical',
    'Mechanical',
    'Department of Management Studies',
  ]

  useEffect(() => {
    const allPending = getPendingAcademicOfficeLeaves()
    setPendingLeaves(allPending)
    const stats = getAcademicOfficeStatsByDepartment()
    setDepartmentStats(stats)
  }, [getPendingAcademicOfficeLeaves, getAcademicOfficeStatsByDepartment])

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  const handleViewDetails = (leaveId) => {
    navigate(`/academic/leave-details/${leaveId}`)
  }

  // Filter leaves by selected department
  const filteredLeaves =
    selectedDepartment === 'All'
      ? pendingLeaves
      : pendingLeaves.filter(
          (leave) => leave.department && leave.department === selectedDepartment,
        )

  // Sort by date (most recent first)
  const sortedLeaves = [...filteredLeaves].sort(
    (a, b) => new Date(b.appliedDate) - new Date(a.appliedDate),
  )

  // Get unique students
  const uniqueStudents = new Set(filteredLeaves.map((leave) => leave.studentId))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-indigo-600">RGIPT Leave Management</div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">
                <strong>Academic Office</strong>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate('/academic/history')}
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
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Academic Office Dashboard</h1>
            <p className="text-gray-600">
              Review and approve leave applications forwarded from departments
            </p>
          </div>

          {/* Department Statistics */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Department-wise Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {departmentStats.map((stat) => (
                <div key={stat.department} className="border border-gray-200 rounded-lg p-4">
                  <p className="font-semibold text-gray-800 text-sm mb-2">{stat.department}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pending:</span>
                      <span className="font-semibold text-yellow-600">{stat.pendingAcademic}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Approved:</span>
                      <span className="font-semibold text-green-600">{stat.approved}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rejected:</span>
                      <span className="font-semibold text-red-600">{stat.rejected}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total:</span>
                      <span className="font-semibold text-gray-800">{stat.total}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-yellow-600 mb-2">
                {filteredLeaves.length}
              </div>
              <div className="text-gray-600">Pending Academic Office Approval</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-indigo-600 mb-2">{uniqueStudents.size}</div>
              <div className="text-gray-600">Students with Pending Leaves</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <button
                onClick={() => navigate('/academic/history')}
                className="text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                View Approval History →
              </button>
            </div>
          </div>

          {/* Department Filter */}
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filter by Department:
            </label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Pending Leaves List */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Pending Leave Applications
              {selectedDepartment !== 'All' && ` - ${selectedDepartment}`}
            </h2>

            {sortedLeaves.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No Pending Leaves</h3>
                <p className="text-gray-600">
                  {selectedDepartment === 'All'
                    ? 'All leave applications have been processed.'
                    : `No pending leaves from ${selectedDepartment}.`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {sortedLeaves.map((leave) => (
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
                            Pending Academic Office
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
                          {leave.departmentApprovedBy && (
                            <div>
                              <strong>Department Approved by:</strong> {leave.departmentApprovedBy}
                            </div>
                          )}
                          {leave.documents && leave.documents.length > 0 && (
                            <div>
                              <strong>Documents:</strong> {leave.documents.length} attached
                            </div>
                          )}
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

export default AcademicOfficeDashboard
