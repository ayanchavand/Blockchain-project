import React, { useEffect, useState } from 'react'
import { Blockchain } from './lib/blockchain'
import AttendanceTable from './components/AttendanceTable'
import AddAttendance from './components/AddAttendance'
import ChainVerifier from './components/ChainVerifier'

const STORAGE_KEY = 'attendanceChain_v1'

export default function App() {
  const [chainObj, setChainObj] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshFlag, setRefreshFlag] = useState(0)

  useEffect(() => {
    (async () => {
      const raw = localStorage.getItem(STORAGE_KEY)
      const bc = new Blockchain()
      if (raw) {
        try {
          const parsed = JSON.parse(raw)
          await bc.initFromStorage(parsed)
        } catch (e) {
          console.error('Failed to parse stored chain:', e)
          await bc.createGenesis()
          localStorage.setItem(STORAGE_KEY, JSON.stringify(bc.toJSON()))
        }
      } else {
        await bc.createGenesis()
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bc.toJSON()))
      }
      setChainObj(bc)
      setLoading(false)
    })()
  }, [])

  const saveChain = async (bc) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bc.toJSON()))
    setRefreshFlag(f => f + 1)
  }

  const handleAdd = async (entry) => {
    if (!chainObj) return
    await chainObj.addBlock(entry)
    saveChain(chainObj)
  }

  const forceReplaceChain = (rawJSON) => {
    // Danger: this is for demo tampering. rawJSON should be array of blocks.
    try {
      const parsed = JSON.parse(rawJSON)
      const bc = new Blockchain()
      bc.initFromStorage(parsed) // note: returns promise but we ignore for quick demo
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed))
      // reload the chain object from storage
      window.location.reload()
    } catch (e) {
      alert('Invalid JSON')
    }
  }

  if (loading) return <div style={{ padding: 20 }}>Starting up...</div>

  return (
    <div className="app">
      <header>
        <h1>Attendance Ledger (Blockchain Demo)</h1>
        <p className="subtitle">Add attendance rows — each row is a block. Storage: localStorage</p>
      </header>

      <main>
        <AddAttendance onAdd={handleAdd} />
        <AttendanceTable key={refreshFlag} chain={chainObj.toJSON()} />
        <ChainVerifier chainObj={chainObj} />
        <section className="tamper">
          <h3>Demo: Manual tamper (advanced)</h3>
          <p>Copy the JSON below, edit a value, paste back and hit Replace (to demonstrate verification failure).</p>
          <TamperBox onReplace={forceReplaceChain} chainJson={JSON.stringify(chainObj.toJSON(), null, 2)} />
        </section>
      </main>

      <footer>
        <small>Tip: open DevTools → Application → Local Storage to inspect stored chain.</small>
      </footer>
    </div>
  )
}

function TamperBox({ onReplace, chainJson }) {
  const [text, setText] = useState(chainJson)
  useEffect(() => setText(chainJson), [chainJson])
  return (
    <div style={{ marginTop: 10 }}>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={10} style={{ width: '100%' }} />
      <div style={{ marginTop: 8 }}>
        <button onClick={() => onReplace(text)}>Replace chain (tamper)</button>
      </div>
    </div>
  )
}
