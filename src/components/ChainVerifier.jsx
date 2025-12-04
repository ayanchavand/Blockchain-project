import React, { useState } from 'react'

export default function ChainVerifier({ chainObj }) {
  const [result, setResult] = useState(null)
  const [running, setRunning] = useState(false)

  const runCheck = async () => {
    setRunning(true)
    const res = await chainObj.isValid()
    setResult(res)
    setRunning(false)
  }

  return (
    <section className="verify-section">
      <h2>Verify Chain</h2>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button onClick={runCheck} disabled={running}>{running ? 'Checking...' : 'Verify Chain'}</button>
        {result && (
          <div style={{ marginLeft: 12 }}>
            {result.valid ? <span style={{ color: 'green' }}>Chain valid ✅</span> : <span style={{ color: 'crimson' }}>Invalid: {result.reason}</span>}
          </div>
        )}
      </div>
    </section>
  )
}
