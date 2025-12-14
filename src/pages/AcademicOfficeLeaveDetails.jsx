import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AcademicOfficeLeaveDetails() {
  const { id } = useParams()
  const { allLeaves, getStudentLeaves, getTotalDaysMissed, updateLeaveStatus, user } = useAuth()
  const navigate = useNavigate()
  const [leave, setLeave] = useState(null)
  const [previousLeaves, setPreviousLeaves] = useState([])
  const [totalDaysMissed, setTotalDaysMissed] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const currentLeave = allLeaves.find((l) => l.id === id)
    if (currentLeave) {
      setLeave(currentLeave)

      // Get student's previous leaves (excluding current one)
      const studentLeaves = getStudentLeaves(currentLeave.studentId)
      const previous = studentLeaves
        .filter((l) => l.id !== id)
        .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
      setPreviousLeaves(previous)

      // Calculate total days missed
      const daysMissed = getTotalDaysMissed(currentLeave.studentId)
      setTotalDaysMissed(daysMissed)
    }
  }, [id, allLeaves, getStudentLeaves, getTotalDaysMissed])

  const handleApprove = async () => {
    if (window.confirm('Are you sure you want to approve this leave application?')) {
      setIsProcessing(true)
      updateLeaveStatus(id, 'Approved', user?.name || user?.email || 'Academic Office', 'academic')
      alert('Leave application approved successfully!')
      navigate('/academic/dashboard')
    }
  }

  const handleDeny = async () => {
    const reason = window.prompt('Please provide a reason for denial (optional):')
    if (reason !== null) {
      setIsProcessing(true)
      updateLeaveStatus(
        id,
        'Rejected',
        user?.name || user?.email || 'Academic Office',
        'academic',
      )
      alert('Leave application has been denied.')
      navigate('/academic/dashboard')
    }
  }

  if (!leave) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-800">Leave application not found</h2>
          <button
            onClick={() => navigate('/academic/dashboard')}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  // Calculate days for current leave
  const fromDate = new Date(leave.fromDate)
  const toDate = new Date(leave.toDate)
  const diffTime = Math.abs(toDate - fromDate)
  const leaveDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/academic/dashboard')}
            className="text-indigo-600 hover:text-indigo-800 mb-4 inline-flex items-center"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Leave Application Details</h1>
          <p className="text-gray-600 mt-2">Review leave application and attached documents</p>
        </div>

        {/* Student Information */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Student Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Student Name</p>
              <p className="text-lg font-semibold text-gray-800">{leave.studentName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Student ID</p>
              <p className="text-lg font-semibold text-gray-800">{leave.studentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Email</p>
              <p className="text-lg font-semibold text-gray-800">
                {leave.contactEmail || 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Department</p>
              <p className="text-lg font-semibold text-gray-800">{leave.department}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Contact Phone</p>
              <p className="text-lg font-semibold text-gray-800">
                {leave.contactPhone || 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Emergency Contact</p>
              <p className="text-lg font-semibold text-gray-800">
                {leave.emergencyContact} ({leave.emergencyPhone})
              </p>
            </div>
          </div>
        </div>

        {/* Leave Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-4">
            <p className="text-sm text-gray-500 mb-1">Total Days Missed (Previous)</p>
            <p className="text-2xl font-bold text-indigo-600">{totalDaysMissed} days</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4">
            <p className="text-sm text-gray-500 mb-1">Current Leave Duration</p>
            <p className="text-2xl font-bold text-orange-600">{leaveDays} days</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4">
            <p className="text-sm text-gray-500 mb-1">Previous Leaves Applied</p>
            <p className="text-2xl font-bold text-purple-600">{previousLeaves.length}</p>
          </div>
        </div>

        {/* Current Leave Details */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Current Leave Application</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Destination</p>
              <p className="text-gray-800">{leave.destination}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">From Date</p>
                <p className="text-gray-800">
                  {new Date(leave.fromDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">To Date</p>
                <p className="text-gray-800">
                  {new Date(leave.toDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Outstay Information</p>
              <p className="text-gray-800">{leave.outstayInfo}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Classes Missed</p>
              <p className="text-gray-800">{leave.classesMissed} classes</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Reason for Leave</p>
              <p className="text-gray-800">{leave.reason}</p>
            </div>
            {leave.departmentApprovedBy && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-green-800 mb-1">
                  Department Approval Status
                </p>
                <p className="text-green-700">
                  Approved by: {leave.departmentApprovedBy} on{' '}
                  {new Date(leave.departmentApprovedDate).toLocaleDateString()}
                </p>
              </div>
            )}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Applied Date</p>
              <p className="text-gray-800">
                {new Date(leave.appliedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Attached Documents */}
        {leave.documents && leave.documents.length > 0 && (
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Attached Documents ({leave.documents.length})
            </h2>
            <div className="space-y-3">
              {leave.documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {doc.type && doc.type.includes('pdf') ? '📄' : '🖼️'}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-800">{doc.name}</p>
                      <p className="text-sm text-gray-500">
                        {doc.type} • {doc.size ? `${(doc.size / 1024).toFixed(2)} KB` : 'N/A'}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {doc.type && doc.type.includes('pdf') ? 'PDF Document' : 'Image File'}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-4">
              <strong>Note:</strong> Documents are attached for verification. Please review all
              documents before making a decision.
            </p>
          </div>
        )}

        {/* Previous Leaves */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Previous Leave Applications</h2>
          {previousLeaves.length === 0 ? (
            <p className="text-gray-600">No previous leave applications found.</p>
          ) : (
            <div className="space-y-3">
              {previousLeaves.map((prevLeave) => {
                const prevFrom = new Date(prevLeave.fromDate)
                const prevTo = new Date(prevLeave.toDate)
                const prevDiff =
                  Math.ceil(Math.abs(prevTo - prevFrom) / (1000 * 60 * 60 * 24)) + 1

                return (
                  <div
                    key={prevLeave.id}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-800">{prevLeave.destination}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(prevLeave.fromDate).toLocaleDateString()} to{' '}
                          {new Date(prevLeave.toDate).toLocaleDateString()} ({prevDiff} days)
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          prevLeave.status === 'Approved'
                            ? 'bg-green-100 text-green-800'
                            : prevLeave.status === 'Rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {prevLeave.status}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-xl p-6">
          <div className="flex gap-4">
            <button
              onClick={handleApprove}
              disabled={isProcessing || leave.status !== 'Pending Academic Office'}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : '✓ Approve Leave'}
            </button>
            <button
              onClick={handleDeny}
              disabled={isProcessing || leave.status !== 'Pending Academic Office'}
              className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : '✗ Deny Leave'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AcademicOfficeLeaveDetails
