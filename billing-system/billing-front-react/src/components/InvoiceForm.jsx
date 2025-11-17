import React, { useEffect, useState } from 'react'

const API_BASE = 'http://localhost:8080/api'

function InvoiceForm({ onCreated }) {
  const [customers, setCustomers] = useState([])
  const [form, setForm] = useState({
    customerId: '',
    title: '',
    amount: '',
    dueDate: '',
    status: 'UNPAID',
    note: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const fetchCustomers = async () => {
    const res = await fetch(`${API_BASE}/customers`)
    const data = await res.json()
    setCustomers(data)
    if (data.length && !form.customerId) {
      setForm((prev) => ({ ...prev, customerId: data[0].id }))
    }
  }

  useEffect(() => {
    fetchCustomers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.customerId || !form.title || !form.amount || !form.dueDate) {
      setMessage('必須項目を入力してください。')
      return
    }

    setSubmitting(true)
    setMessage('')

    try {
      const payload = {
        customerId: Number(form.customerId),
        title: form.title,
        amount: Number(form.amount),
        dueDate: form.dueDate,
        status: form.status,
        note: form.note || null,
      }

      const res = await fetch(`${API_BASE}/invoices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }

      setMessage('登録しました。')
      if (onCreated) {
        onCreated()
      }

      setForm((prev) => ({
        ...prev,
        title: '',
        amount: '',
        dueDate: '',
        status: 'UNPAID',
        note: '',
      }))
    } catch (err) {
      console.error(err)
      setMessage('登録に失敗しました。')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          取引先<span style={{ color: 'red' }}>*</span>
          <select name="customerId" value={form.customerId} onChange={handleChange}>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          件名<span style={{ color: 'red' }}>*</span>
          <input name="title" type="text" value={form.title} onChange={handleChange} />
        </label>

        <label>
          金額<span style={{ color: 'red' }}>*</span>
          <input
            name="amount"
            type="number"
            min="0"
            step="1000"
            value={form.amount}
            onChange={handleChange}
          />
        </label>

        <label>
          期日<span style={{ color: 'red' }}>*</span>
          <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
        </label>

        <label>
          ステータス
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="UNPAID">未払い</option>
            <option value="PAID">支払済</option>
            <option value="OVERDUE">滞納</option>
          </select>
        </label>

        <label>
          メモ
          <textarea name="note" rows={2} value={form.note} onChange={handleChange} />
        </label>
      </div>

      <button className="primary" type="submit" disabled={submitting}>
        登録
      </button>
      <span style={{ marginLeft: 12, fontSize: 13 }}>{message}</span>
    </form>
  )
}

export default InvoiceForm
