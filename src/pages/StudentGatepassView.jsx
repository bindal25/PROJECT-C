import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function StudentGatepassView() {
  const { id } = useParams()
  const { user, getGatepassByLeaveId, getStudentGatepasses } = useAuth()
  const navigate = useNavigate()
  const [gatepass, setGatepass] = useState(null)

  useEffect(() => {
    if (id) {
      const gp = getGatepassByLeaveId(id)
      setGatepass(gp)
    } else {
      // Get all gatepasses for student
      const allGatepasses = getStudentGatepasses(user?.studentId)
      if (allGatepasses.length > 0) {
        // Show most recent active gatepass
        const active = allGatepasses.filter((gp) => gp.status === 'Active')
        if (active.length > 0) {
          setGatepass(active[0])
        } else {
          setGatepass(allGatepasses[0])
        }
      }
    }
  }, [id, user, getGatepassByLeaveId, getStudentGatepasses])

  if (!gatepass) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center py-12 px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Gatepass Found</h2>
          <p className="text-gray-600 mb-6">
            You don't have any gatepass generated yet. Gatepass will be available after your leave
            is approved and processed by Hostel Office.
          </p>
          <button
            onClick={() => navigate('/student/dashboard')}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  // Generate simple barcode representation (visual bars)
  const renderBarcode = (code) => {
    return (
      <div className="bg-white p-4 border-2 border-gray-800">
        <div className="flex items-center justify-center gap-1 mb-2">
          {code.split('').map((char, i) => (
            <div
              key={i}
              className="bg-black"
              style={{
                width: '3px',
                height: '60px',
                margin: '0 1px',
              }}
            />
          ))}
        </div>
        <p className="text-center font-mono text-sm font-bold tracking-wider">{code}</p>
      </div>
    )
  }

  const fromDate = new Date(gatepass.fromDate)
  const toDate = new Date(gatepass.toDate)
  const diffTime = Math.abs(toDate - fromDate)
  const validDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/student/dashboard')}
            className="text-indigo-600 hover:text-indigo-800 mb-4 inline-flex items-center"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Gatepass</h1>
        </div>

        {/* Gatepass Card */}
        <div className="bg-white rounded-lg shadow-2xl p-8 border-4 border-indigo-600">
          {/* Header */}
          <div className="text-center mb-6 border-b-2 border-gray-200 pb-4">
            <h2 className="text-2xl font-bold text-indigo-600 mb-2">
              Rajiv Gandhi Institute of Petroleum Technology
            </h2>
            <h3 className="text-xl font-semibold text-gray-800">GATE PASS</h3>
          </div>

          {/* Student Info */}
          <div className="mb-6 space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">Student Name</p>
                <p className="text-lg font-bold text-gray-800">{gatepass.studentName}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">Student ID</p>
                <p className="text-lg font-bold text-gray-800">{gatepass.studentId}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-1">Destination</p>
              <p className="text-lg text-gray-800">{gatepass.destination}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">Valid From</p>
                <p className="text-lg text-gray-800">
                  {fromDate.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-1">Valid To</p>
                <p className="text-lg text-gray-800">
                  {toDate.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>Duration:</strong> {validDays} day(s)
              </p>
            </div>
          </div>

          {/* Barcode */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-600 mb-2 text-center">
              Barcode (Scan at Gate)
            </p>
            <div className="flex justify-center">{renderBarcode(gatepass.barcode)}</div>
            <p className="text-xs text-gray-500 text-center mt-2">
              Present this barcode at the gate for scanning
            </p>
          </div>

          {/* Status and Exit Info */}
          <div className="border-t-2 border-gray-200 pt-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-gray-600 mb-1">Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    gatepass.status === 'Active'
                      ? 'bg-green-100 text-green-800'
                      : gatepass.status === 'Used'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {gatepass.status}
                </span>
              </div>
              {gatepass.exitTime && (
                <div>
                  <p className="font-semibold text-gray-600 mb-1">Exit Time</p>
                  <p className="text-gray-800">
                    {new Date(gatepass.exitTime).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
            {gatepass.generatedDate && (
              <div className="mt-4 text-xs text-gray-500">
                <p>
                  Generated on:{' '}
                  {new Date(gatepass.generatedDate).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h3 className="font-bold text-gray-800 mb-3">Instructions:</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start">
              <span className="mr-2">1.</span>
              <span>Present this gatepass at the main gate</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">2.</span>
              <span>Gate guard will scan the barcode to record your exit</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">3.</span>
              <span>Exit time will be automatically recorded</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">4.</span>
              <span>Gatepass is valid only for the dates mentioned above</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default StudentGatepassView

