import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function DepartmentHistory() {
  const { user, logout, getLeavesByDepartment, getDepartmentApprovalStats } = useAuth()
  const navigate = useNavigate()
  const [allDeptLeaves, setAllDeptLeaves] = useState([])
  const [stats, setStats] = useState(null)
  const [filterStatus, setFilterStatus] = useState('All')

  useEffect(() => {
    if (user && user.department) {
      const leaves = getLeavesByDepartment(user.department)
      setAllDeptLeaves(leaves)
      const departmentStats = getDepartmentApprovalStats(user.department)
      setStats(departmentStats)
    }
  }, [user, getLeavesByDepartment, getDepartmentApprovalStats])

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  const filteredLeaves =
    filterStatus === 'All'
      ? allDeptLeaves
      : allDeptLeaves.filter((leave) => leave.status === filterStatus)

  const sortedLeaves = [...filteredLeaves].sort(
    (a, b) => new Date(b.appliedDate) - new Date(a.appliedDate),
  )

  // Get unique students who were approved
  const approvedStudents = new Set(
    allDeptLeaves.filter((l) => l.status === 'Approved').map((l) => l.studentId),
  )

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
                  onClick={() => navigate('/department/dashboard')}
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
              onClick={() => navigate('/department/dashboard')}
              className="text-indigo-600 hover:text-indigo-800 mb-4 inline-flex items-center"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Approval History</h1>
            <p className="text-gray-600 mt-2">View all leave applications processed by your department</p>
          </div>

          {/* Statistics */}
          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
                <div className="text-sm text-gray-600">Total Leaves</div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
                <div className="text-sm text-gray-600">Approved</div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{stats.denied}</div>
                <div className="text-sm text-gray-600">Denied</div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-4 text-center">
                <div className="text-2xl font-bold text-indigo-600">{approvedStudents.size}</div>
                <div className="text-sm text-gray-600">Students Approved</div>
              </div>
            </div>
          )}

          {/* Filter */}
          <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterStatus('All')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filterStatus === 'All'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('Pending')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filterStatus === 'Pending'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilterStatus('Approved')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filterStatus === 'Approved'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Approved
              </button>
              <button
                onClick={() => setFilterStatus('Rejected')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filterStatus === 'Rejected'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Rejected
              </button>
            </div>
          </div>

          {/* Leaves List */}
          {sortedLeaves.length === 0 ? (
            <div className="bg-white rounded-lg shadow-xl p-12 text-center">
              <div className="text-6xl mb-4">📭</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No Leave Records</h3>
              <p className="text-gray-600">
                {filterStatus === 'All'
                  ? 'No leave applications found for this department.'
                  : `No ${filterStatus.toLowerCase()} leaves found.`}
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
                        </div>
                      </div>
                      <button
                        onClick={() => navigate(`/department/leave-details/${leave.id}`)}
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

export default DepartmentHistory



