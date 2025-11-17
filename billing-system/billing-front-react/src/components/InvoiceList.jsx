import React, { useEffect, useState } from 'react'

const API_BASE = 'http://localhost:8080/api'

const statusOptions = [
  { value: '', label: '（すべて）' },
  { value: 'UNPAID', label: '未払い' },
  { value: 'PAID', label: '支払済' },
  { value: 'OVERDUE', label: '滞納' },
]

function InvoiceList({ reloadKey }) {
  const [customers, setCustomers] = useState([])
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedCustomerId, setSelectedCustomerId] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')

  const fetchCustomers = async () => {
    const res = await fetch(`${API_BASE}/customers`)
    const data = await res.json()
    setCustomers(data)
  }

  const fetchInvoices = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedCustomerId) {
        params.append('customerId', selectedCustomerId)
      }
      if (selectedStatus) {
        params.append('status', selectedStatus)
      }
      const query = params.toString()
      const url = query ? `${API_BASE}/invoices?${query}` : `${API_BASE}/invoices`
      const res = await fetch(url)
      const data = await res.json()
      setInvoices(data)
    } finally {
      setLoading(false)
    }
  }

  const resetFilter = () => {
    setSelectedCustomerId('')
    setSelectedStatus('')
    fetchInvoices()
  }

  const formatAmount = (amount) => {
    if (amount == null) return ''
    return Number(amount).toLocaleString('ja-JP', {
      style: 'currency',
      currency: 'JPY',
    })
  }

  useEffect(() => {
    fetchCustomers()
    fetchInvoices()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    fetchInvoices()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey])

  return (
    <section>
      <div className="filter-row">
        <label>
          取引先：
          <select value={selectedCustomerId} onChange={(e) => setSelectedCustomerId(e.target.value)}>
            <option value="">（すべて）</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          ステータス：
          <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
            {statusOptions.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <div>
          <button className="primary" onClick={fetchInvoices}>
            検索
          </button>
          <button style={{ marginLeft: 8 }} onClick={resetFilter}>
            リセット
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        {loading ? (
          <p>読み込み中...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>取引先</th>
                <th>件名</th>
                <th>金額</th>
                <th>期日</th>
                <th>ステータス</th>
                <th>メモ</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td>{inv.id}</td>
                  <td>{inv.customer?.name}</td>
                  <td>{inv.title}</td>
                  <td>{formatAmount(inv.amount)}</td>
                  <td>{inv.dueDate}</td>
                  <td>
                    <span className={`status-chip status-${inv.status}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td>{inv.note}</td>
                </tr>
              ))}
              {!invoices.length && (
                <tr>
                  <td colSpan={7}>データがありません。</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}

export default InvoiceList
