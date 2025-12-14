import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function StudentDashboard() {
  const { user, logout, leaves, getStudentGatepasses } = useAuth()
  const navigate = useNavigate()
  const [activeGatepass, setActiveGatepass] = useState(null)

  useEffect(() => {
    const gatepasses = getStudentGatepasses(user?.studentId)
    const active = gatepasses.find((gp) => gp.status === 'Active' || gp.status === 'Used')
    setActiveGatepass(active)
  }, [user, getStudentGatepasses, leaves])

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  const pendingLeaves = leaves.filter((leave) => leave.status === 'Pending').length
  const approvedLeaves = leaves.filter(
    (leave) => leave.status === 'Approved' || leave.status === 'Approved - Pending Gatepass' || leave.status === 'Approved - Gatepass Generated',
  ).length
  const rejectedLeaves = leaves.filter((leave) => leave.status === 'Rejected').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-indigo-600">RGIPT Leave Management</div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">Welcome, {user?.fullName || 'Student'}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Section */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Student Dashboard</h1>
            <p className="text-gray-600">
              Student ID: {user?.studentId} | Department: {user?.department} | Year: {user?.year}
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-yellow-600 mb-2">{pendingLeaves}</div>
              <div className="text-gray-600">Pending Leaves</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">{approvedLeaves}</div>
              <div className="text-gray-600">Approved Leaves</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-red-600 mb-2">{rejectedLeaves}</div>
              <div className="text-gray-600">Rejected Leaves</div>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/student/apply-leave"
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition text-center group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition">📝</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Apply for Leave</h3>
              <p className="text-gray-600">Submit a new leave application</p>
            </Link>

            <Link
              to="/student/leave-status"
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition text-center group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition">📊</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Applied Leave Status</h3>
              <p className="text-gray-600">Check status of your leave applications</p>
            </Link>

            <Link
              to="/student/leave-history"
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition text-center group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition">📜</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Leave History</h3>
              <p className="text-gray-600">View all your past leave records</p>
            </Link>

            {activeGatepass ? (
              <Link
                to={`/student/gatepass/${activeGatepass.leaveId}`}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition text-center group border-2 border-indigo-500"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition">🎫</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">View Gatepass</h3>
                <p className="text-gray-600">View your active gatepass</p>
                {activeGatepass.status === 'Used' && (
                  <p className="text-xs text-blue-600 mt-2">Exit Recorded</p>
                )}
              </Link>
            ) : (
              <div className="bg-gray-100 rounded-lg shadow-lg p-8 text-center opacity-60">
                <div className="text-5xl mb-4">🎫</div>
                <h3 className="text-xl font-bold text-gray-600 mb-2">Gatepass</h3>
                <p className="text-gray-500">No active gatepass</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard



