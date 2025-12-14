import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ApplyLeave() {
  const { user, addLeave, leaves } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    destination: '',
    fromDate: '',
    toDate: '',
    outstayInfo: '',
    classesMissed: '',
    reason: '',
    contactPhone: '',
    contactEmail: '',
    emergencyContact: '',
    emergencyPhone: '',
  })
  const [errors, setErrors] = useState({})
  const [lastLeave, setLastLeave] = useState(null)
  const [documents, setDocuments] = useState([])

  useEffect(() => {
    // Find last leave applied in current semester
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth()
    // Assuming semester: Jan-Jun (0-5) or Jul-Dec (6-11)
    const semester = currentMonth < 6 ? `Spring ${currentYear}` : `Fall ${currentYear}`

    const semesterLeaves = leaves.filter((leave) => {
      const leaveDate = new Date(leave.fromDate)
      const leaveYear = leaveDate.getFullYear()
      const leaveMonth = leaveDate.getMonth()
      const leaveSemester = leaveMonth < 6 ? `Spring ${leaveYear}` : `Fall ${leaveYear}`
      return leaveSemester === semester
    })

    if (semesterLeaves.length > 0) {
      // Sort by date, most recent first
      semesterLeaves.sort((a, b) => new Date(b.fromDate) - new Date(a.fromDate))
      setLastLeave(semesterLeaves[0])
    }
  }, [leaves])

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      })
    }
  }

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)
    const validFiles = []
    const invalidFiles = []

    files.forEach((file) => {
      const fileType = file.type.toLowerCase()
      const fileName = file.name.toLowerCase()
      const validTypes = [
        'application/pdf',
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/gif',
      ]
      const validExtensions = ['.pdf', '.jpeg', '.jpg', '.png', '.gif']

      const hasValidType = validTypes.includes(fileType)
      const hasValidExtension = validExtensions.some((ext) => fileName.endsWith(ext))

      if (hasValidType || hasValidExtension) {
        if (file.size <= 5 * 1024 * 1024) {
          // Max 5MB per file
          validFiles.push({
            file: file,
            name: file.name,
            size: file.size,
            type: file.type,
            id: Date.now() + Math.random(),
          })
        } else {
          invalidFiles.push({ name: file.name, reason: 'File size exceeds 5MB' })
        }
      } else {
        invalidFiles.push({ name: file.name, reason: 'Invalid file type' })
      }
    })

    if (invalidFiles.length > 0) {
      alert(
        `Some files were not added:\n${invalidFiles
          .map((f) => `${f.name}: ${f.reason}`)
          .join('\n')}\n\nAccepted formats: PDF, JPEG, JPG, PNG, GIF (Max 5MB per file)`,
      )
    }

    setDocuments([...documents, ...validFiles])
  }

  const removeDocument = (id) => {
    setDocuments(documents.filter((doc) => doc.id !== id))
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required'
    }

    if (!formData.fromDate) {
      newErrors.fromDate = 'From date is required'
    }

    if (!formData.toDate) {
      newErrors.toDate = 'To date is required'
    }

    if (formData.fromDate && formData.toDate) {
      const from = new Date(formData.fromDate)
      const to = new Date(formData.toDate)
      if (to < from) {
        newErrors.toDate = 'To date must be after from date'
      }
    }

    if (!formData.outstayInfo.trim()) {
      newErrors.outstayInfo = 'Outstay information is required'
    }

    if (!formData.classesMissed) {
      newErrors.classesMissed = 'Number of classes missed is required'
    } else if (parseInt(formData.classesMissed) < 0) {
      newErrors.classesMissed = 'Number of classes must be 0 or more'
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Reason for leave is required'
    }

    if (!formData.contactPhone.trim()) {
      newErrors.contactPhone = 'Contact phone number is required'
    } else if (!/^\d{10}$/.test(formData.contactPhone.replace(/[\s-]/g, ''))) {
      newErrors.contactPhone = 'Please enter a valid 10-digit phone number'
    }

    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Contact email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address'
    }

    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = 'Emergency contact name is required'
    }

    if (!formData.emergencyPhone.trim()) {
      newErrors.emergencyPhone = 'Emergency contact phone is required'
    } else if (!/^\d{10}$/.test(formData.emergencyPhone.replace(/[\s-]/g, ''))) {
      newErrors.emergencyPhone = 'Please enter a valid 10-digit phone number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      // Convert files to base64 for storage (in production, upload to server)
      const documentData = documents.map((doc) => ({
        name: doc.name,
        size: doc.size,
        type: doc.type,
        // In production, you would upload the file and store the URL
        // For demo, we'll just store the file info
      }))

      const leaveData = {
        ...formData,
        studentId: user.studentId,
        studentName: user.fullName,
        department: user.department, // Include department for filtering
        classesMissed: parseInt(formData.classesMissed),
        documents: documentData,
        documentCount: documents.length,
      }
      addLeave(leaveData)
      alert('Leave application submitted successfully!')
      navigate('/student/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/student/dashboard')}
            className="text-indigo-600 hover:text-indigo-800 mb-4 inline-flex items-center"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Apply for Leave</h1>
          <p className="text-gray-600 mt-2">Fill in the details to submit your leave application</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* Last Leave Information */}
          {lastLeave && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">Last Leave Applied (This Semester)</h3>
              <div className="text-sm text-blue-700">
                <p>
                  <strong>Destination:</strong> {lastLeave.destination}
                </p>
                <p>
                  <strong>Dates:</strong> {new Date(lastLeave.fromDate).toLocaleDateString()} to{' '}
                  {new Date(lastLeave.toDate).toLocaleDateString()}
                </p>
                <p>
                  <strong>Status:</strong>{' '}
                  <span
                    className={`font-semibold ${
                      lastLeave.status === 'Approved'
                        ? 'text-green-600'
                        : lastLeave.status === 'Rejected'
                          ? 'text-red-600'
                          : 'text-yellow-600'
                    }`}
                  >
                    {lastLeave.status}
                  </span>
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Destination */}
            <div>
              <label htmlFor="destination" className="block text-sm font-semibold text-gray-700 mb-2">
                Where are you going? <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="destination"
                name="destination"
                value={formData.destination}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                  errors.destination ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your destination"
              />
              {errors.destination && (
                <p className="text-red-500 text-sm mt-1">{errors.destination}</p>
              )}
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fromDate" className="block text-sm font-semibold text-gray-700 mb-2">
                  From Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="fromDate"
                  name="fromDate"
                  value={formData.fromDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                    errors.fromDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.fromDate && (
                  <p className="text-red-500 text-sm mt-1">{errors.fromDate}</p>
                )}
              </div>

              <div>
                <label htmlFor="toDate" className="block text-sm font-semibold text-gray-700 mb-2">
                  To Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="toDate"
                  name="toDate"
                  value={formData.toDate}
                  onChange={handleInputChange}
                  min={formData.fromDate || new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                    errors.toDate ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.toDate && <p className="text-red-500 text-sm mt-1">{errors.toDate}</p>}
              </div>
            </div>

            {/* Outstay Information */}
            <div>
              <label htmlFor="outstayInfo" className="block text-sm font-semibold text-gray-700 mb-2">
                Outstay Information <span className="text-red-500">*</span>
              </label>
              <textarea
                id="outstayInfo"
                name="outstayInfo"
                value={formData.outstayInfo}
                onChange={handleInputChange}
                rows="3"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                  errors.outstayInfo ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Provide details about your outstay (where you'll be staying, contact information, etc.)"
              />
              {errors.outstayInfo && (
                <p className="text-red-500 text-sm mt-1">{errors.outstayInfo}</p>
              )}
            </div>

            {/* Classes Missed */}
            <div>
              <label htmlFor="classesMissed" className="block text-sm font-semibold text-gray-700 mb-2">
                Number of Classes Missed <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="classesMissed"
                name="classesMissed"
                value={formData.classesMissed}
                onChange={handleInputChange}
                min="0"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                  errors.classesMissed ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter number of classes you will miss"
              />
              {errors.classesMissed && (
                <p className="text-red-500 text-sm mt-1">{errors.classesMissed}</p>
              )}
            </div>

            {/* Reason for Leave */}
            <div>
              <label htmlFor="reason" className="block text-sm font-semibold text-gray-700 mb-2">
                Reason for Leave <span className="text-red-500">*</span>
              </label>
              <textarea
                id="reason"
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                rows="4"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                  errors.reason ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Provide a detailed reason for your leave application"
              />
              {errors.reason && <p className="text-red-500 text-sm mt-1">{errors.reason}</p>}
            </div>

            {/* Contact Information Section */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Contact Information</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Phone */}
                <div>
                  <label
                    htmlFor="contactPhone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Contact Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="contactPhone"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                      errors.contactPhone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your phone number"
                  />
                  {errors.contactPhone && (
                    <p className="text-red-500 text-sm mt-1">{errors.contactPhone}</p>
                  )}
                </div>

                {/* Contact Email */}
                <div>
                  <label
                    htmlFor="contactEmail"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Contact Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                      errors.contactEmail ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email address"
                  />
                  {errors.contactEmail && (
                    <p className="text-red-500 text-sm mt-1">{errors.contactEmail}</p>
                  )}
                </div>

                {/* Emergency Contact Name */}
                <div>
                  <label
                    htmlFor="emergencyContact"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Emergency Contact Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="emergencyContact"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                      errors.emergencyContact ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter emergency contact name"
                  />
                  {errors.emergencyContact && (
                    <p className="text-red-500 text-sm mt-1">{errors.emergencyContact}</p>
                  )}
                </div>

                {/* Emergency Contact Phone */}
                <div>
                  <label
                    htmlFor="emergencyPhone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Emergency Contact Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="emergencyPhone"
                    name="emergencyPhone"
                    value={formData.emergencyPhone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition ${
                      errors.emergencyPhone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter emergency contact phone"
                  />
                  {errors.emergencyPhone && (
                    <p className="text-red-500 text-sm mt-1">{errors.emergencyPhone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Documents Upload Section */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Attach Documents (Optional)</h3>
              <p className="text-sm text-gray-600 mb-4">
                You can attach supporting documents like medical certificates, invitation letters,
                etc. Accepted formats: PDF, JPEG, JPG, PNG, GIF (Max 5MB per file)
              </p>

              <div className="mb-4">
                <label
                  htmlFor="documents"
                  className="block w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-400 transition text-center"
                >
                  <input
                    type="file"
                    id="documents"
                    name="documents"
                    multiple
                    accept=".pdf,.jpeg,.jpg,.png,.gif,application/pdf,image/jpeg,image/jpg,image/png,image/gif"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="flex flex-col items-center">
                    <svg
                      className="w-8 h-8 text-gray-400 mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    <span className="text-sm text-gray-600">
                      Click to upload or drag and drop files here
                    </span>
                  </div>
                </label>
              </div>

              {/* Display Selected Documents */}
              {documents.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700">
                    Selected Documents ({documents.length}):
                  </p>
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-3"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="text-2xl">
                          {doc.type.includes('pdf') ? '📄' : '🖼️'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">
                            {doc.name}
                          </p>
                          <p className="text-xs text-gray-500">{formatFileSize(doc.size)}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeDocument(doc.id)}
                        className="ml-2 text-red-600 hover:text-red-800 transition"
                        title="Remove file"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition text-lg"
              >
                Submit Leave Application
              </button>
              <button
                type="button"
                onClick={() => navigate('/student/dashboard')}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-semibold transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ApplyLeave

