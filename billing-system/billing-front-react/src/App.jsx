import React, { useState } from 'react'
import InvoiceList from './components/InvoiceList'
import InvoiceForm from './components/InvoiceForm'

function App() {
  const [reloadKey, setReloadKey] = useState(0)

  const handleCreated = () => {
    setReloadKey((prev) => prev + 1)
  }

  return (
    <div>
      <header className="app-header">
        <h1>請求・入金ステータス管理</h1>
        <small>Spring Boot + React + Vite</small>
      </header>

      <main className="app-container">
        <InvoiceList reloadKey={reloadKey} />

        <div className="form-card">
          <h2>新規請求登録</h2>
          <InvoiceForm onCreated={handleCreated} />
        </div>
      </main>
    </div>
  )
}

export default App
