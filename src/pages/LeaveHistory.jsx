import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LeaveHistory() {
  const { leaves } = useAuth()
  const navigate = useNavigate()
  const [filterStatus, setFilterStatus] = useState('All')

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'Pending Academic Office':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved':
        return '✓'
      case 'Rejected':
        return '✗'
      case 'Pending':
        return '⏳'
      case 'Pending Academic Office':
        return '📋'
      default:
        return '?'
    }
  }

  // Filter leaves based on status
  const filteredLeaves =
    filterStatus === 'All'
      ? leaves
      : leaves.filter((leave) => leave.status === filterStatus)

  // Sort leaves by date (most recent first)
  const sortedLeaves = [...filteredLeaves].sort(
    (a, b) => new Date(b.appliedDate) - new Date(a.appliedDate),
  )

  // Calculate statistics
  const totalLeaves = leaves.length
  const approvedCount = leaves.filter((l) => l.status === 'Approved').length
  const rejectedCount = leaves.filter((l) => l.status === 'Rejected').length
  const pendingCount = leaves.filter((l) => l.status === 'Pending').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/student/dashboard')}
            className="text-indigo-600 hover:text-indigo-800 mb-4 inline-flex items-center"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Leave History</h1>
          <p className="text-gray-600 mt-2">View all your past and current leave applications</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-gray-800">{totalLeaves}</div>
            <div className="text-sm text-gray-600">Total Leaves</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
            <div className="text-sm text-gray-600">Approved</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
            <div className="text-sm text-gray-600">Rejected</div>
          </div>
        </div>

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
              <button
                onClick={() => setFilterStatus('Pending Academic Office')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filterStatus === 'Pending Academic Office'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Pending Academic
              </button>
          </div>
        </div>

        {/* Leaves List */}
        {sortedLeaves.length === 0 ? (
          <div className="bg-white rounded-lg shadow-xl p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Leave Records</h3>
            <p className="text-gray-600 mb-6">
              {filterStatus === 'All'
                ? "You haven't applied for any leaves yet."
                : `No ${filterStatus.toLowerCase()} leaves found.`}
            </p>
            {filterStatus !== 'All' && (
              <button
                onClick={() => setFilterStatus('All')}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
              >
                View All Leaves
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedLeaves.map((leave) => (
              <div
                key={leave.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">{leave.destination}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(
                          leave.status,
                        )}`}
                      >
                        {getStatusIcon(leave.status)} {leave.status}
                      </span>
                    </div>
                    <p className="text-gray-600">
                      {new Date(leave.fromDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}{' '}
                      to{' '}
                      {new Date(leave.toDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500 mt-2 md:mt-0">
                    Applied: {new Date(leave.appliedDate).toLocaleDateString()}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Outstay Information:</p>
                    <p className="text-sm text-gray-600">{leave.outstayInfo}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Classes Missed:</p>
                    <p className="text-sm text-gray-600">{leave.classesMissed} classes</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm font-semibold text-gray-700 mb-1">Reason:</p>
                    <p className="text-sm text-gray-600">{leave.reason}</p>
                  </div>
                  {/* Contact Information */}
                  {(leave.contactPhone || leave.contactEmail || leave.emergencyContact) && (
                    <>
                      <div className="md:col-span-2 border-t border-gray-200 pt-4 mt-2">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Contact Information:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {leave.contactPhone && (
                            <div>
                              <p className="text-xs text-gray-500">Contact Phone:</p>
                              <p className="text-sm text-gray-800">{leave.contactPhone}</p>
                            </div>
                          )}
                          {leave.contactEmail && (
                            <div>
                              <p className="text-xs text-gray-500">Contact Email:</p>
                              <p className="text-sm text-gray-800">{leave.contactEmail}</p>
                            </div>
                          )}
                          {leave.emergencyContact && (
                            <div>
                              <p className="text-xs text-gray-500">Emergency Contact:</p>
                              <p className="text-sm text-gray-800">{leave.emergencyContact}</p>
                            </div>
                          )}
                          {leave.emergencyPhone && (
                            <div>
                              <p className="text-xs text-gray-500">Emergency Phone:</p>
                              <p className="text-sm text-gray-800">{leave.emergencyPhone}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                  {/* Documents */}
                  {leave.documents && leave.documents.length > 0 && (
                    <div className="md:col-span-2 border-t border-gray-200 pt-4 mt-2">
                      <p className="text-sm font-semibold text-gray-700 mb-2">
                        Attached Documents ({leave.documents.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {leave.documents.map((doc, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2"
                          >
                            <span className="text-lg">
                              {doc.type && doc.type.includes('pdf') ? '📄' : '🖼️'}
                            </span>
                            <span className="text-sm text-gray-700">{doc.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default LeaveHistory

