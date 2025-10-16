import { useState } from 'react'
import './App.css'

// Sample student data
const students = [
  { id: 1, name: 'Poonisha' },
  { id: 2, name: 'Reethu' },
  { id: 3, name: 'Priya' },
  { id: 4, name: 'Rahul' },
  { id: 5, name: 'Sajid' },
  { id: 6, name: 'Rishi' },
  { id: 7, name: 'Misba' },
  { id: 8, name: 'Jeshan' },
  { id: 9, name: 'Jhsamitha' },
  { id: 10, name: 'Shahul' }
]

function AttendanceTracker() {
  // State to track which students are present
  const [presentStudents, setPresentStudents] = useState(new Set())

  // Function to handle checkbox changes
  const handleStudentToggle = (studentId) => {
    setPresentStudents(prev => {
      const newSet = new Set(prev)
      if (newSet.has(studentId)) {
        newSet.delete(studentId)
      } else {
        newSet.add(studentId)
      }
      return newSet
    })
  }

  // Calculate total present count
  const totalPresent = presentStudents.size
  const totalStudents = students.length

  // Calculate attendance percentage
  const attendancePercentage = totalStudents > 0 ? Math.round((totalPresent / totalStudents) * 100) : 0

  return (
    <div className="attendance-tracker">
      <h1>Attendance Tracker</h1>
      <div className="summary">
        <p className="count-display">
          Present: <span className="count">{totalPresent}</span> / {totalStudents}
        </p>
        <p className="percentage">
          {attendancePercentage}% attendance
        </p>
        <div className="progress-container">
          <div 
            className="progress-bar" 
            style={{ 
              width: `${attendancePercentage}%`,
              '--progress-width': `${attendancePercentage}%`
            }}
          ></div>
        </div>
      </div>
      
      <div className="student-list">
        <h2>Students</h2>
        {students.map((student, index) => (
          <div 
            key={student.id} 
            className="student-item"
            style={{ '--item-delay': index }}
          >
            <label className="student-checkbox">
              <input
                type="checkbox"
                checked={presentStudents.has(student.id)}
                onChange={() => handleStudentToggle(student.id)}
              />
              <span className="student-name">{student.name}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  return <AttendanceTracker />
}

export default App
