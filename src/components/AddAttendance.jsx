import React, { useState } from 'react'

export default function AddAttendance({ onAdd }) {
  const [studentId, setStudentId] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState('Present')

  const submit = (e) => {
    e.preventDefault()
    if (!studentId || !name) {
      alert('Fill ID and name')
      return
    }
    onAdd({ studentId: studentId.trim(), name: name.trim(), status })
    setStudentId('')
    setName('')
    setStatus('Present')
  }

  return (
    <section className="add-section">
      <h2>Mark Attendance</h2>
      <form onSubmit={submit} className="add-form">
        <input placeholder="Student ID" value={studentId} onChange={e => setStudentId(e.target.value)} />
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option>Present</option>
          <option>Absent</option>
          <option>Late</option>
        </select>
        <button type="submit">Add</button>
      </form>
    </section>
  )
}
