import React from 'react'

export default function AttendanceTable({ chain = [] }) {
  // chain is array of blocks
  return (
    <section className="table-section">
      <h2>Ledger (blocks)</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Timestamp</th>
              <th>Student ID</th>
              <th>Name</th>
              <th>Status</th>
              <th>Prev Hash (first 10)</th>
              <th>Hash (first 10)</th>
            </tr>
          </thead>
          <tbody>
            {chain.map((b) => (
              <tr key={b.index}>
                <td>{b.index}</td>
                <td>{new Date(b.timestamp).toLocaleString()}</td>
                <td>{b.data?.studentId ?? '-'}</td>
                <td>{b.data?.name ?? '-'}</td>
                <td>{b.data?.status ?? '-'}</td>
                <td className="mono">{(b.previousHash || '').slice(0, 10)}</td>
                <td className="mono">{(b.hash || '').slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
