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
                                <th style={ui.table.headerCell}>Date</th>
                                <th style={ui.table.headerCell}>Type</th>
                                <th style={ui.table.headerCell}>Category</th>
                                <th style={ui.table.headerCellRight}>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((t) => (
                                <tr key={t.id}>
                                    <td style={ui.table.cell}>{t.date}</td>
                                    <td style={{ ...ui.table.cell, textTransform: 'capitalize' }}>{t.type}</td>
                                    <td style={ui.table.cellTruncate}>{t.category}</td>
                                    <td style={ui.table.cellRight}>${t.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    )
}