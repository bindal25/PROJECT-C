import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [leaves, setLeaves] = useState([])
  const [allLeaves, setAllLeaves] = useState([]) // All leaves from all students
  const [gatepasses, setGatepasses] = useState([]) // All gatepasses

  // Load user and all leaves from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      
      // Load student leaves if student
      if (userData.role === 'student') {
        const savedLeaves = localStorage.getItem(`leaves_${userData.studentId}`)
        if (savedLeaves) {
          setLeaves(JSON.parse(savedLeaves))
        }
      }
    }
    
    // Load all leaves
    const savedAllLeaves = localStorage.getItem('allLeaves')
    if (savedAllLeaves) {
      setAllLeaves(JSON.parse(savedAllLeaves))
    }
    
    // Load gatepasses
    const savedGatepasses = localStorage.getItem('gatepasses')
    if (savedGatepasses) {
      setGatepasses(JSON.parse(savedGatepasses))
    }
  }, [])

  const login = (userData) => {
    setUser(userData)
    // Save user to localStorage
    localStorage.setItem('currentUser', JSON.stringify(userData))
    
    // Load student leaves if student
    if (userData.role === 'student') {
      const savedLeaves = localStorage.getItem(`leaves_${userData.studentId}`)
      if (savedLeaves) {
        setLeaves(JSON.parse(savedLeaves))
      }
    }
    
    // Load all leaves for department users
    const savedAllLeaves = localStorage.getItem('allLeaves')
    if (savedAllLeaves) {
      setAllLeaves(JSON.parse(savedAllLeaves))
    }
    
    // Load gatepasses
    const savedGatepasses = localStorage.getItem('gatepasses')
    if (savedGatepasses) {
      setGatepasses(JSON.parse(savedGatepasses))
    }
  }

  const logout = () => {
    setUser(null)
    setLeaves([])
    localStorage.removeItem('currentUser')
  }

  const addLeave = (leaveData) => {
    const newLeave = {
      ...leaveData,
      id: Date.now().toString(),
      status: 'Pending',
      appliedDate: new Date().toISOString(),
      approvedBy: null,
      approvedDate: null,
    }
    const updatedLeaves = [newLeave, ...leaves]
    setLeaves(updatedLeaves)
    
    // Also add to all leaves
    const updatedAllLeaves = [newLeave, ...allLeaves]
    setAllLeaves(updatedAllLeaves)
    localStorage.setItem('allLeaves', JSON.stringify(updatedAllLeaves))
    
    // Save to localStorage for student
    if (user && user.role === 'student') {
      localStorage.setItem(`leaves_${user.studentId}`, JSON.stringify(updatedLeaves))
    }
    return newLeave
  }

  // Get leaves by department
  const getLeavesByDepartment = (department) => {
    return allLeaves.filter(
      (leave) => leave.department && leave.department.toLowerCase() === department.toLowerCase()
    )
  }

  // Get student's previous leaves
  const getStudentLeaves = (studentId) => {
    return allLeaves.filter((leave) => leave.studentId === studentId)
  }

  // Calculate total days missed from approved leaves
  const getTotalDaysMissed = (studentId) => {
    const studentLeaves = getStudentLeaves(studentId)
    const approvedLeaves = studentLeaves.filter((leave) => leave.status === 'Approved')
    
    let totalDays = 0
    approvedLeaves.forEach((leave) => {
      const from = new Date(leave.fromDate)
      const to = new Date(leave.toDate)
      const diffTime = Math.abs(to - from)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1 // +1 to include both dates
      totalDays += diffDays
    })
    
    return totalDays
  }

  // Approve or deny leave (for department and academic office)
  const updateLeaveStatus = (leaveId, status, approverName, approverRole) => {
    const updatedAllLeaves = allLeaves.map((leave) => {
      if (leave.id === leaveId) {
        // If department approves, forward to academic office
        if (approverRole === 'department' && status === 'Approved') {
          return {
            ...leave,
            status: 'Pending Academic Office',
            departmentApprovedBy: approverName,
            departmentApprovedDate: new Date().toISOString(),
            approvedBy: null,
            approvedDate: null,
          }
        }
        // If academic office approves, forward to hostel office for gatepass
        if (approverRole === 'academic' && status === 'Approved') {
          return {
            ...leave,
            status: 'Approved - Pending Gatepass',
            approvedBy: approverName,
            approvedDate: new Date().toISOString(),
          }
        }
        // If academic office rejects, finalize rejection
        if (approverRole === 'academic' && status === 'Rejected') {
          return {
            ...leave,
            status: status,
            approvedBy: approverName,
            approvedDate: new Date().toISOString(),
          }
        }
        // For rejections or other cases
        return {
          ...leave,
          status: status,
          approvedBy: approverName,
          approvedDate: new Date().toISOString(),
        }
      }
      return leave
    })
    
    setAllLeaves(updatedAllLeaves)
    localStorage.setItem('allLeaves', JSON.stringify(updatedAllLeaves))
    
    // Update student's leaves if they're logged in
    if (user && user.role === 'student') {
      const updatedStudentLeaves = leaves.map((leave) => {
        if (leave.id === leaveId) {
          const updatedLeave = updatedAllLeaves.find((l) => l.id === leaveId)
          return updatedLeave || leave
        }
        return leave
      })
      setLeaves(updatedStudentLeaves)
      localStorage.setItem(`leaves_${user.studentId}`, JSON.stringify(updatedStudentLeaves))
    }
  }

  // Get leaves pending academic office approval
  const getPendingAcademicOfficeLeaves = () => {
    return allLeaves.filter((leave) => leave.status === 'Pending Academic Office')
  }

  // Get academic office statistics by department
  const getAcademicOfficeStatsByDepartment = () => {
    const departments = [
      'Computer Science & Engineering',
      'Mathematics and Computing',
      'Electronics and Electrical',
      'Petroleum',
      'Chemical',
      'Mechanical',
      'Department of Management Studies',
    ]

    return departments.map((dept) => {
      const deptLeaves = getLeavesByDepartment(dept)
      const pendingAcademic = deptLeaves.filter(
        (l) => l.status === 'Pending Academic Office',
      ).length
      const approved = deptLeaves.filter((l) => l.status === 'Approved').length
      const rejected = deptLeaves.filter((l) => l.status === 'Rejected').length
      const pending = deptLeaves.filter((l) => l.status === 'Pending').length

      return {
        department: dept,
        total: deptLeaves.length,
        pendingAcademic,
        approved,
        rejected,
        pending,
      }
    })
  }

  // Get department approval statistics
  const getDepartmentApprovalStats = (department) => {
    const deptLeaves = getLeavesByDepartment(department)
    const approved = deptLeaves.filter((l) => l.status === 'Approved').length
    const denied = deptLeaves.filter((l) => l.status === 'Rejected').length
    const pending = deptLeaves.filter((l) => l.status === 'Pending').length
    const pendingAcademic = deptLeaves.filter(
      (l) => l.status === 'Pending Academic Office',
    ).length
    const uniqueStudents = new Set(deptLeaves.map((l) => l.studentId)).size
    
    return {
      total: deptLeaves.length,
      approved,
      denied,
      pending,
      pendingAcademic,
      uniqueStudents,
    }
  }

  // Get academic office statistics
  const getAcademicOfficeStats = () => {
    const allPending = getPendingAcademicOfficeLeaves().length
    const allApproved = allLeaves.filter((l) => l.status === 'Approved' || l.status === 'Approved - Pending Gatepass').length
    const allRejected = allLeaves.filter((l) => l.status === 'Rejected').length
    const allPendingDept = allLeaves.filter((l) => l.status === 'Pending').length

    return {
      pendingAcademic: allPending,
      approved: allApproved,
      rejected: allRejected,
      pendingDepartment: allPendingDept,
      total: allLeaves.length,
    }
  }

  // Generate gatepass for approved leave
  const generateGatepass = (leaveId, generatedBy) => {
    const leave = allLeaves.find((l) => l.id === leaveId)
    if (!leave) return null

    // Generate unique barcode (using timestamp + random)
    const barcode = `GP${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    const gatepass = {
      id: Date.now().toString(),
      leaveId: leaveId,
      studentId: leave.studentId,
      studentName: leave.studentName,
      barcode: barcode,
      fromDate: leave.fromDate,
      toDate: leave.toDate,
      destination: leave.destination,
      generatedBy: generatedBy,
      generatedDate: new Date().toISOString(),
      exitTime: null,
      scannedBy: null,
      scannedDate: null,
      status: 'Active', // Active, Used, Expired
    }

    const updatedGatepasses = [gatepass, ...gatepasses]
    setGatepasses(updatedGatepasses)
    localStorage.setItem('gatepasses', JSON.stringify(updatedGatepasses))

    // Update leave status
    const updatedAllLeaves = allLeaves.map((l) => {
      if (l.id === leaveId) {
        return {
          ...l,
          status: 'Approved - Gatepass Generated',
          gatepassId: gatepass.id,
        }
      }
      return l
    })
    setAllLeaves(updatedAllLeaves)
    localStorage.setItem('allLeaves', JSON.stringify(updatedAllLeaves))

    // Update student leaves if logged in
    if (user && user.role === 'student') {
      const updatedStudentLeaves = leaves.map((l) => {
        if (l.id === leaveId) {
          return {
            ...l,
            status: 'Approved - Gatepass Generated',
            gatepassId: gatepass.id,
          }
        }
        return l
      })
      setLeaves(updatedStudentLeaves)
      localStorage.setItem(`leaves_${user.studentId}`, JSON.stringify(updatedStudentLeaves))
    }

    return gatepass
  }

  // Get leaves pending gatepass generation
  const getPendingGatepassLeaves = () => {
    return allLeaves.filter((l) => l.status === 'Approved - Pending Gatepass')
  }

  // Get gatepass by barcode
  const getGatepassByBarcode = (barcode) => {
    return gatepasses.find((gp) => gp.barcode === barcode)
  }

  // Get gatepass by leave ID
  const getGatepassByLeaveId = (leaveId) => {
    return gatepasses.find((gp) => gp.leaveId === leaveId)
  }

  // Get student gatepasses
  const getStudentGatepasses = (studentId) => {
    return gatepasses.filter((gp) => gp.studentId === studentId)
  }

  // Scan gatepass (record exit time)
  const scanGatepass = (barcode, scannedBy) => {
    const gatepass = getGatepassByBarcode(barcode)
    if (!gatepass) return null

    if (gatepass.exitTime) {
      return { error: 'Gatepass already scanned' }
    }

    const updatedGatepasses = gatepasses.map((gp) => {
      if (gp.barcode === barcode) {
        return {
          ...gp,
          exitTime: new Date().toISOString(),
          scannedBy: scannedBy,
          scannedDate: new Date().toISOString(),
          status: 'Used',
        }
      }
      return gp
    })

    setGatepasses(updatedGatepasses)
    localStorage.setItem('gatepasses', JSON.stringify(updatedGatepasses))

    return updatedGatepasses.find((gp) => gp.barcode === barcode)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        leaves,
        addLeave,
        allLeaves,
        getLeavesByDepartment,
        getStudentLeaves,
        getTotalDaysMissed,
        updateLeaveStatus,
        getDepartmentApprovalStats,
        getPendingAcademicOfficeLeaves,
        getAcademicOfficeStatsByDepartment,
        getAcademicOfficeStats,
        generateGatepass,
        getPendingGatepassLeaves,
        getGatepassByBarcode,
        getGatepassByLeaveId,
        getStudentGatepasses,
        scanGatepass,
        gatepasses,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

