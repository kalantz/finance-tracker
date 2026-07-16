import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import api from '../api/client'
import * as ui from '../styles/uiStyles'

type Transaction = {
    id: number
    type: 'income' | 'expense'
    category: string
    amount: number
    description?: string
    date: string
}

export default function TransactionsPage() {
    const [items, setItems] = useState<Transaction[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [type, setType] = useState<'income' | 'expense'>('income')
    const [category, setCategory] = useState('')
    const [amount, setAmount] = useState('')
    const [description, setDescription] = useState('')
    const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
    const [editingId, setEditingId] = useState<number | null>(null)
    const [editType, setEditType] = useState<'income' | 'expense'>('income')
    const [editCategory, setEditCategory] = useState('')
    const [editAmount, setEditAmount] = useState('')
    const [editDescription, setEditDescription] = useState('')
    const [editDate, setEditDate] = useState(() => new Date().toISOString().slice(0, 10))

    async function loadTransactions() {
        try {
            const res = await api.get('/transactions')
            setItems(res.data)
        } catch {
            setError('Failed to load transactions')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadTransactions()
    }, [])

    async function onSubmit(e: FormEvent) {
        e.preventDefault()
        setError('')

        try {
            await api.post('/transactions', {
                type,
                category,
                amount: Number(amount),
                description: description || null,
                date,
            })
            
            setCategory('')
            setAmount('')
            setDescription('')
            await loadTransactions()
        } catch {
            setError('Could not create transaction')
        }
    }

    function startEdit(t: Transaction) {
        setEditingId(t.id)
        setEditType(t.type)
        setEditCategory(t.category)
        setEditAmount(String(t.amount))
        setEditDescription(t.description ?? '')
        setEditDate(t.date)
    }

    function cancelEdit() {
        setEditingId(null)
    }

    async function saveEdit(id: number) {
        setError('')
        try {
            await api.put(`/transactions/${id}`, {
                type: editType,
                category: editCategory,
                amount: Number(editAmount),
                description: editDescription || null,
                date: editDate,
            })
            setEditingId(null)
            await loadTransactions()
        } catch {
            setError('Could not update transaction')
        }
    }

    async function onDelete(id: number) {
        setError('')
        try {
            await api.delete(`/transactions/${id}`)
            await loadTransactions()
        } catch {
            setError('Could not delete transaction')
        }
    }

    return (
        <main style={ui.page()}>
            <h1>Transactions</h1>

            <form onSubmit={onSubmit} style={ui.form.grid}>
                <select value={type} onChange={(e) => setType(e.target.value as 'income' | 'expense')}>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <input
                    placeholder="Category (salary, rent, groceries, etc.)"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />

                <input
                    placeholder="Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

                <button type="submit" style={ui.form.button}>
                    Add Transaction
                </button>
            </form>

            {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
            {loading ? <p>Loading...</p> : null}

            {!loading && (
                <div style={ui.table.wrapper}>
                    <table style={ui.table.table}>
                        <thead>
                            <tr>
                                <th style={{ ...ui.table.headerCell, width: '12%' }}>Date</th>
                                <th style={{ ...ui.table.headerCell, width: '10%' }}>Type</th>
                                <th style={{ ...ui.table.headerCell, width: '18%' }}>Category</th>
                                <th style={{ ...ui.table.headerCell, width: '32%' }}>Description</th>
                                <th style={{ ...ui.table.headerCellRight, width: '13%' }}>Amount</th>
                                <th style={{ ...ui.table.headerCell, width: '15%' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((t) => (
                                editingId === t.id ? (
                                    <tr key={t.id}>
                                        <td style={ui.table.cellNowrap}>
                                            <input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.table.cell}>
                                            <select value={editType} onChange={(e) => setEditType(e.target.value as 'income' | 'expense')} style={ui.actions.editInput}>
                                                <option value="income">Income</option>
                                                <option value="expense">Expense</option>
                                            </select>
                                        </td>
                                        <td style={ui.table.cell}>
                                            <input type="text" value={editCategory} onChange={(e) => setEditCategory(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.table.cell}>
                                            <input type="text" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} style={ui.actions.editInput} placeholder="Optional note" />
                                        </td>
                                        <td style={ui.table.cellRight}>
                                            <input type="number" step="0.01" min="0" value={editAmount} onChange={(e) => setEditAmount(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.actions.cell}>
                                            <button onClick={() => saveEdit(t.id)}>Save</button>
                                            <button onClick={cancelEdit}>Cancel</button>
                                        </td>
                                    </tr>
                                ) : (
                                    <tr key={t.id}>
                                        <td style={ui.table.cellNowrap}>{t.date}</td>
                                        <td style={{ ...ui.table.cell, textTransform: 'capitalize' }}>{t.type}</td>
                                        <td style={ui.table.cellTruncate}>{t.category}</td>
                                        <td style={{ ...ui.table.cellWrap, color: t.description ? '#111827' : '#9ca3af'}}>
                                            {t.description || '—'}
                                        </td>
                                        <td style={ui.table.cellRight}>{t.amount.toFixed(2)}</td>
                                        <td style={ui.actions.cell}>
                                            <button onClick={() => startEdit(t)}>Edit</button>
                                            <button onClick={() => onDelete(t.id)}>Delete</button>
                                        </td>
                                    </tr>
                                )
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    )
}