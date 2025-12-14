import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Homepage from './pages/Homepage'
import SignIn from './pages/SignIn'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import ApplyLeave from './pages/ApplyLeave'
import LeaveStatus from './pages/LeaveStatus'
import LeaveHistory from './pages/LeaveHistory'
import DepartmentDashboard from './pages/DepartmentDashboard'
import DepartmentLeaveDetails from './pages/DepartmentLeaveDetails'
import DepartmentHistory from './pages/DepartmentHistory'
import AcademicOfficeDashboard from './pages/AcademicOfficeDashboard'
import AcademicOfficeLeaveDetails from './pages/AcademicOfficeLeaveDetails'
import AcademicOfficeHistory from './pages/AcademicOfficeHistory'
import HostelOfficeDashboard from './pages/HostelOfficeDashboard'
import HostelOfficeLeaveDetails from './pages/HostelOfficeLeaveDetails'
import GateOfficeDashboard from './pages/GateOfficeDashboard'
import StudentGatepassView from './pages/StudentGatepassView'

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useAuth()
  if (!user) {
    return <Navigate to="/signin" replace />
  }
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />
  }
  return children
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/apply-leave"
          element={
            <ProtectedRoute requiredRole="student">
              <ApplyLeave />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/leave-status"
          element={
            <ProtectedRoute requiredRole="student">
              <LeaveStatus />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/leave-history"
          element={
            <ProtectedRoute requiredRole="student">
              <LeaveHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/department/dashboard"
          element={
            <ProtectedRoute requiredRole="department">
              <DepartmentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/department/leave-details/:id"
          element={
            <ProtectedRoute requiredRole="department">
              <DepartmentLeaveDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/department/history"
          element={
            <ProtectedRoute requiredRole="department">
              <DepartmentHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/academic/dashboard"
          element={
            <ProtectedRoute requiredRole="academic">
              <AcademicOfficeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/academic/leave-details/:id"
          element={
            <ProtectedRoute requiredRole="academic">
              <AcademicOfficeLeaveDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/academic/history"
          element={
            <ProtectedRoute requiredRole="academic">
              <AcademicOfficeHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hostel/dashboard"
          element={
            <ProtectedRoute requiredRole="hostel">
              <HostelOfficeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hostel/leave-details/:id"
          element={
            <ProtectedRoute requiredRole="hostel">
              <HostelOfficeLeaveDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gate/dashboard"
          element={
            <ProtectedRoute requiredRole="gate">
              <GateOfficeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/gatepass/:id"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentGatepassView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student/gatepass"
          element={
            <ProtectedRoute requiredRole="student">
              <StudentGatepassView />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
