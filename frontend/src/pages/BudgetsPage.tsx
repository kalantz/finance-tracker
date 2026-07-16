import { useEffect, useState } from 'react'
import api from '../api/client'
import * as ui from '../styles/uiStyles'

type Budget = {
  id: number
  category: string
  monthly_limit: number
  month: string
}

type Transaction = {
  id: number
  type: 'income' | 'expense'
  category: string
  amount: number
  description?: string
  date: string
}

export default function BudgetsPage() {
  const [items, setItems] = useState<Budget[]>([])
  const [category, setCategory] = useState('')
  const [monthlyLimit, setMonthlyLimit] = useState('')
  const [month, setMonth] = useState(() => {
    const now = new Date()
    return `${now.getFullYear()} -${String(now.getMonth() + 1).padStart(2, '0')}`
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState<{ used: number; remaining: number; over: number }>({
    used: 0,
    remaining: 0,
    over: 0,
  })
  const [transactions, setTransactions] = useState<Transaction[]>([])

  async function loadBudgets() {
    setLoading(true)
    try {
      const [budgetsRes, transactionsRes] = await Promise.all([
        api.get('/budgets'),
        api.get('/transactions'),
      ])

      const budgets = budgetsRes.data as Budget[]
      const txs = transactionsRes.data as Transaction[]

      setTransactions(txs)

      const matchingBudgets = budgets.filter((budget) => budget.month === month)

      const monthlyExpenses = txs
        .filter((tx) => tx.type === 'expense' && tx.date.startsWith(month))
        .reduce((sum, tx) => sum + tx.amount, 0)

      const totalBudget = matchingBudgets.reduce(
        (sum, budget) => sum + budget.monthly_limit,
        0
      )

      setItems(matchingBudgets)
      setSummary({
        used: monthlyExpenses,
        remaining: totalBudget - monthlyExpenses,
        over: Math.max(0, monthlyExpenses - totalBudget),
      })
    } catch {
      setError('Could not load budgets')
    } finally {
      setLoading(false)
    }
  }

    useEffect(() => {
    void loadBudgets()
    }, [month])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      await api.post('/budgets', {
        category,
        monthly_limit: Number(monthlyLimit),
        month,
      })

      setCategory('')
      setMonthlyLimit('')
      setMonth('')
      setSuccess('Budget added successfully')
      await loadBudgets()
    } catch {
      setError('Could not create budget')
    }
  }

  async function onDelete(id: number) {
    try {
      await api.delete(`/budgets/${id}`)
      await loadBudgets()
    } catch {
      setError('Could not delete budget')
    }
  }

  function getSpentForBudget(budget: Budget) {
    return transactions
      .filter(
        (tx) =>
          tx.type === 'expense' &&
          tx.category.toLowerCase() === budget.category.toLowerCase() &&
          tx.date.startsWith(month)
      )
      .reduce((sum, tx) => sum + tx.amount, 0)
  }

  function isOverBudget(budget: Budget) {
    return getSpentForBudget(budget) > budget.monthly_limit
  }

  return (
    <main style={ui.page()}>
      <h1>Budgets</h1>

      <form onSubmit={onSubmit} style={ui.form.grid}>
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="Monthly Limit"
          value={monthlyLimit}
          onChange={(e) => setMonthlyLimit(e.target.value)}
          required
        />

        <input
          placeholder="Month (e.g. 2026-07)"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          required
        />

        <button type="submit" style={ui.form.button}>
          Add Budget
        </button>
      </form>

      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
      {success ? <p style={{ color: '#166534' }}>{success}</p> : null}

      <div
        style={{
          display: 'grid',
          gap: 12,
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          margin: '20px 0',
        }}
      >
        <section style={ui.card}>
          <p style={{ margin: 0, color: '#555' }}>Used</p>
          <h3 style={{ margin: '6px 0 0' }}>${summary.used.toFixed(2)}</h3>
        </section>

        <section style={ui.card}>
          <p style={{ margin: 0, color: '#555' }}>Remaining</p>
          <h3 style={{ margin: '6px 0 0' }}>${summary.remaining.toFixed(2)}</h3>
        </section>

        <section style={ui.card}>
          <p style={{ margin: 0, color: '#555' }}>Over</p>
          <h3 style={{ margin: '6px 0 0' }}>${summary.over.toFixed(2)}</h3>
        </section>
      </div>

      {loading ? <p>Loading...</p> : null}

      {!loading && (
        <div style={ui.table.wrapper}>
          <table style={ui.table.table}>
            <thead>
              <tr>
                <th style={ui.table.headerCell}>Category</th>
                <th style={ui.table.headerCellRight}>Monthly Limit</th>
                <th style={ui.table.headerCellRight}>Spent</th>
                <th style={ui.table.headerCell}>Month</th>
                <th style={ui.table.headerCell}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    style={{ ...ui.table.cell, textAlign: 'center', color: '#6b7280' }}
                  >
                    No budgets yet. Add your first one above.
                  </td>
                </tr>
              ) : (
                items.map((budget) => {
                  const over = isOverBudget(budget)
                  return (
                    <tr key={budget.id} style={over ? { backgroundColor: '#fef2f2' } : undefined}>
                      <td style={{ ...ui.table.cell, color: over ? '#b91c1c' : undefined }}>
                        {budget.category}
                        {over ? <span style={{ marginLeft: 8, fontSize: 12, color: '#b91c1c' }}>Over budget</span> : null}
                      </td>
                      <td style={ui.table.cellRight}>${budget.monthly_limit.toFixed(2)}</td>
                      <td style={{ ...ui.table.cellRight, color: over ? '#b91c1c' : undefined }}>${getSpentForBudget(budget).toFixed(2)}</td>
                      <td style={ui.table.cell}>{budget.month}</td>
                      <td style={ui.table.cell}>
                        <button onClick={() => onDelete(budget.id)} style={ui.actions.deleteButton}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}