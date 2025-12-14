import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AcademicOfficeHistory() {
  const { user, logout, allLeaves, getLeavesByDepartment, getAcademicOfficeStatsByDepartment } =
    useAuth()
  const navigate = useNavigate()
  const [selectedDepartment, setSelectedDepartment] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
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
    const stats = getAcademicOfficeStatsByDepartment()
    setDepartmentStats(stats)
  }, [getAcademicOfficeStatsByDepartment])

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  // Filter leaves
  let filteredLeaves = allLeaves

  if (selectedDepartment !== 'All') {
    filteredLeaves = getLeavesByDepartment(selectedDepartment)
  }

  if (filterStatus !== 'All') {
    filteredLeaves = filteredLeaves.filter((leave) => leave.status === filterStatus)
  }

  // Exclude initial pending (department pending) leaves
  filteredLeaves = filteredLeaves.filter((leave) => leave.status !== 'Pending')

  const sortedLeaves = [...filteredLeaves].sort(
    (a, b) => new Date(b.appliedDate) - new Date(a.appliedDate),
  )

  // Get statistics for selected department
  const currentDeptStats =
    selectedDepartment === 'All'
      ? null
      : departmentStats.find((stat) => stat.department === selectedDepartment)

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
                  onClick={() => navigate('/academic/dashboard')}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
                >
                  Dashboard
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
          <div className="mb-6">
            <button
              onClick={() => navigate('/academic/dashboard')}
              className="text-indigo-600 hover:text-indigo-800 mb-4 inline-flex items-center"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Approval History</h1>
            <p className="text-gray-600 mt-2">
              View all leave applications processed by Academic Office
            </p>
          </div>

          {/* Department Statistics */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Department-wise Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {departmentStats.map((stat) => (
                <div key={stat.department} className="border border-gray-200 rounded-lg p-4">
                  <p className="font-semibold text-gray-800 text-sm mb-2">{stat.department}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pending Academic:</span>
                      <span className="font-semibold text-yellow-600">
                        {stat.pendingAcademic}
                      </span>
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

          {/* Selected Department Stats */}
          {currentDeptStats && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-gray-800">{currentDeptStats.total}</div>
                <div className="text-sm text-gray-600">Total Leaves</div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {currentDeptStats.approved}
                </div>
                <div className="text-sm text-gray-600">Approved</div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{currentDeptStats.rejected}</div>
                <div className="text-sm text-gray-600">Rejected</div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {currentDeptStats.pendingAcademic}
                </div>
                <div className="text-sm text-gray-600">Pending Academic</div>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Filter by Department:
                </label>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Filter by Status:
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                >
                  <option value="All">All</option>
                  <option value="Pending Academic Office">Pending Academic Office</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>

          {/* Leaves List */}
          {sortedLeaves.length === 0 ? (
            <div className="bg-white rounded-lg shadow-xl p-12 text-center">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No Leave Records</h3>
              <p className="text-gray-600">
                {filterStatus === 'All' && selectedDepartment === 'All'
                  ? 'No leave applications found.'
                  : `No leaves found for the selected filters.`}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {sortedLeaves.map((leave) => {
                const fromDate = new Date(leave.fromDate)
                const toDate = new Date(leave.toDate)
                const diffTime = Math.abs(toDate - fromDate)
                const leaveDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1

                return (
                  <div
                    key={leave.id}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-800">{leave.destination}</h3>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              leave.status === 'Approved'
                                ? 'bg-green-100 text-green-800'
                                : leave.status === 'Rejected'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {leave.status}
                          </span>
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-semibold">
                            {leave.department}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                          <div>
                            <strong>Student:</strong> {leave.studentName} ({leave.studentId})
                          </div>
                          <div>
                            <strong>Email:</strong> {leave.contactEmail || 'N/A'}
                          </div>
                          <div>
                            <strong>Dates:</strong>{' '}
                            {new Date(leave.fromDate).toLocaleDateString()} to{' '}
                            {new Date(leave.toDate).toLocaleDateString()} ({leaveDays} days)
                          </div>
                          {leave.approvedBy && (
                            <div>
                              <strong>Processed by:</strong> {leave.approvedBy}
                            </div>
                          )}
                          {leave.approvedDate && (
                            <div>
                              <strong>Processed on:</strong>{' '}
                              {new Date(leave.approvedDate).toLocaleDateString()}
                            </div>
                          )}
                          {leave.departmentApprovedBy && (
                            <div>
                              <strong>Dept Approved by:</strong> {leave.departmentApprovedBy}
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => navigate(`/academic/leave-details/${leave.id}`)}
                        className="mt-4 md:mt-0 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AcademicOfficeHistory
