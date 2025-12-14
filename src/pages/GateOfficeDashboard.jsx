import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function GateOfficeDashboard() {
  const { user, logout, scanGatepass, gatepasses } = useAuth()
  const navigate = useNavigate()
  const [barcodeInput, setBarcodeInput] = useState('')
  const [scanResult, setScanResult] = useState(null)
  const [error, setError] = useState('')

  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  const handleScan = () => {
    if (!barcodeInput.trim()) {
      setError('Please enter a barcode')
      return
    }

    setError('')
    const result = scanGatepass(barcodeInput.trim(), user?.name || user?.email || 'Gate Office')

    if (result && result.error) {
      setError(result.error)
      setScanResult(null)
    } else if (result) {
      setScanResult(result)
      setBarcodeInput('')
      setTimeout(() => {
        setScanResult(null)
      }, 5000)
    } else {
      setError('Gatepass not found')
      setScanResult(null)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleScan()
    }
  }

  // Get recent scans (last 10)
  const recentScans = gatepasses
    .filter((gp) => gp.exitTime)
    .sort((a, b) => new Date(b.exitTime) - new Date(a.exitTime))
    .slice(0, 10)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-indigo-600">RGIPT Leave Management</div>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">
                <strong>Gate Office</strong>
              </span>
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
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Gate Office Dashboard</h1>
            <p className="text-gray-600">Scan gatepass barcode to record student exit</p>
          </div>

          {/* Barcode Scanner */}
          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Scan Gatepass</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Enter or Scan Barcode
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={barcodeInput}
                    onChange={(e) => setBarcodeInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter barcode or scan..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-lg"
                    autoFocus
                  />
                  <button
                    onClick={handleScan}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition"
                  >
                    Scan
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 font-semibold">{error}</p>
                </div>
              )}

              {scanResult && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl">✅</div>
                    <div>
                      <h3 className="text-xl font-bold text-green-800">Gatepass Scanned Successfully</h3>
                      <p className="text-green-600">Exit time recorded</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-gray-700">Student Name:</p>
                      <p className="text-gray-800">{scanResult.studentName}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Student ID:</p>
                      <p className="text-gray-800">{scanResult.studentId}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Destination:</p>
                      <p className="text-gray-800">{scanResult.destination}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Exit Time:</p>
                      <p className="text-gray-800">
                        {new Date(scanResult.exitTime).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Valid From:</p>
                      <p className="text-gray-800">
                        {new Date(scanResult.fromDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">Valid To:</p>
                      <p className="text-gray-800">
                        {new Date(scanResult.toDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Recent Scans */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Scans</h2>
            {recentScans.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No scans recorded yet</p>
            ) : (
              <div className="space-y-3">
                {recentScans.map((gatepass) => (
                  <div
                    key={gatepass.id}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-gray-800">{gatepass.studentName}</h3>
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-semibold">
                            Scanned
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                          <div>
                            <strong>ID:</strong> {gatepass.studentId}
                          </div>
                          <div>
                            <strong>Exit Time:</strong>{' '}
                            {new Date(gatepass.exitTime).toLocaleString()}
                          </div>
                          <div>
                            <strong>Barcode:</strong> {gatepass.barcode}
                          </div>
                        </div>
                      </div>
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

export default GateOfficeDashboard

