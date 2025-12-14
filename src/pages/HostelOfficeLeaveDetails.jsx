import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function HostelOfficeLeaveDetails() {
  const { id } = useParams()
  const { allLeaves, generateGatepass, user, getGatepassByLeaveId } = useAuth()
  const navigate = useNavigate()
  const [leave, setLeave] = useState(null)
  const [existingGatepass, setExistingGatepass] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    const currentLeave = allLeaves.find((l) => l.id === id)
    if (currentLeave) {
      setLeave(currentLeave)
      const gatepass = getGatepassByLeaveId(id)
      setExistingGatepass(gatepass)
    }
  }, [id, allLeaves, getGatepassByLeaveId])

  const handleGenerateGatepass = () => {
    if (
      window.confirm(
        `Generate gatepass for ${leave.studentName}? The gatepass will use the dates from the leave application: ${new Date(leave.fromDate).toLocaleDateString()} to ${new Date(leave.toDate).toLocaleDateString()}`,
      )
    ) {
      setIsGenerating(true)
      const gatepass = generateGatepass(id, user?.name || user?.email || 'Hostel Office')
      if (gatepass) {
        setExistingGatepass(gatepass)
        alert('Gatepass generated successfully!')
      }
      setIsGenerating(false)
    }
  }

  if (!leave) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-800">Leave application not found</h2>
          <button
            onClick={() => navigate('/hostel/dashboard')}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  // Calculate days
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
            onClick={() => navigate('/hostel/dashboard')}
            className="text-indigo-600 hover:text-indigo-800 mb-4 inline-flex items-center"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Generate Gatepass</h1>
          <p className="text-gray-600 mt-2">Review leave details and generate gatepass</p>
        </div>

        {/* Leave Details */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Leave Application Details</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Student Name</p>
                <p className="text-gray-800">{leave.studentName}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Student ID</p>
                <p className="text-gray-800">{leave.studentId}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Department</p>
                <p className="text-gray-800">{leave.department}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Email</p>
                <p className="text-gray-800">{leave.contactEmail || 'N/A'}</p>
              </div>
            </div>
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
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-semibold text-blue-800 mb-1">
                Gatepass will be valid for:
              </p>
              <p className="text-blue-700">
                {new Date(leave.fromDate).toLocaleDateString()} to{' '}
                {new Date(leave.toDate).toLocaleDateString()} ({leaveDays} days)
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Outstay Information</p>
              <p className="text-gray-800">{leave.outstayInfo}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-1">Reason</p>
              <p className="text-gray-800">{leave.reason}</p>
            </div>
          </div>
        </div>

        {/* Gatepass Status */}
        {existingGatepass ? (
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="text-lg font-bold text-green-800 mb-2">Gatepass Already Generated</h3>
              <div className="space-y-2 text-sm">
                <p>
                  <strong>Barcode:</strong> {existingGatepass.barcode}
                </p>
                <p>
                  <strong>Generated on:</strong>{' '}
                  {new Date(existingGatepass.generatedDate).toLocaleString()}
                </p>
                <p>
                  <strong>Status:</strong> {existingGatepass.status}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-xl p-6">
            <button
              onClick={handleGenerateGatepass}
              disabled={isGenerating}
              className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isGenerating ? 'Generating...' : 'Generate Gatepass'}
            </button>
            <p className="text-sm text-gray-600 mt-4 text-center">
              The gatepass will use the same dates as specified in the leave application
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default HostelOfficeLeaveDetails

