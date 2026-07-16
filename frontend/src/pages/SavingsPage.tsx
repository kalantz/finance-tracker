import React, { useEffect, useState } from 'react'
import api from '../api/client'
import * as ui from '../styles/uiStyles'

type SavingGoal = {
    id: number
    name: string
    target_amount: number
    current_amount: number
    target_date?: string | null
}

export default function SavingsPage() {
    const [items, setItems] = useState<SavingGoal[]>([])
    const [name, setName] = useState('')
    const [targetAmount, setTargetAmount] = useState('')
    const [currentAmount, setCurrentAmount] = useState('')
    const [targetDate, setTargetDate] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    async function loadGoals() {
        try {
            const res = await api.get('/saving_goals')
            setItems(res.data)
        } catch {
            setError('Could not laod savings goals')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadGoals()
    }, [])

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setError('')

        try {
            await api.post('/saving_goals', {
                name,
                target_amount: Number(targetAmount),
                current_amount: Number(currentAmount || 0),
                target_date: targetDate || null,
            })

            setName('')
            setTargetAmount('')
            setCurrentAmount('')
            setTargetDate('')
            await loadGoals()
        } catch {
            setError('Could not create savings goal')
        }
    }

    async function onDelete(id: number) {
        try {
            await api.delete(`/saving_goals/${id}`)
            await loadGoals()
        } catch {
            setError('Could not delete savings goal')
        }
    }

    function getProgress(goal: SavingGoal) {
        if (goal.target_amount === 0) return 0
        return Math.min(100, (goal.current_amount / goal.target_amount) * 100)
    }

    function getRemaining(goal: SavingGoal) {
        return Math.max(0, goal.target_amount - goal.current_amount)
    }

    return (
        <main style={ui.page()}>
            <h1>Savings Goals</h1>

            <form onSubmit={onSubmit} style={ui.form.grid}>
                <input
                    placeholder="Goal name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Target amount"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Current amount"
                    value={currentAmount}
                    onChange={(e) => setCurrentAmount(e.target.value)}
                />

                <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                />

                <button type="submit" style={ui.form.button}>
                    Add Goal
                </button>
            </form>

            {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
            {loading ? <p>Loading...</p> : null}

            {!loading && (
                <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: 20 }}>
                    <section style={ui.card}>
                        <p style={{ margin: 0, color: '#555' }}>Total Target</p>
                        <h3 style={{ margin: '6px 0 0' }}>${items.reduce((sum, goal) => sum + goal.target_amount, 0).toFixed(2)}</h3>
                    </section>
                    <section style={ui.card}>
                        <p style={{ margin: 0, color: '#555' }}>Total Saved</p>
                        <h3 style={{ margin: '6px 0 0' }}>${items.reduce((sum, goal) => sum + goal.current_amount, 0).toFixed(2)}</h3>
                    </section>
                    <section style={ui.card}>
                        <p style={{ margin: 0, color: '#555' }}>Overall Progress</p>
                        <h3 style={{ margin: '6px 0 0' }}>
                            {items.length === 0 ? '0%' : `${((items.reduce((sum, goal) => sum + goal.current_amount, 0) / items.reduce((sum, goal) => sum + goal.target_amount, 0)) * 100).toFixed(0)}%`}
                        </h3>
                    </section>
                </div>
            )}

            {!loading && (
                <div style={ui.table.wrapper}>
                    <table style={ui.table.table}>
                        <thead>
                            <tr>
                                <th style={ui.table.headerCell}>Goal</th>
                                <th style={ui.table.headerCellRight}>Target</th>
                                <th style={ui.table.headerCellRight}>Current</th>
                                <th style={ui.table.headerCell}>Progress</th>
                                <th style={ui.table.headerCell}>Target Date</th>
                                <th style={ui.table.headerCell}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 ? (
                                <tr>
                                    <td colSpan={6} style={{ ...ui.table.cell, textAlign: 'center', color: '#6b7280' }}>
                                        No savings goals yet.
                                    </td>
                                </tr>
                            ) : (
                                items.map((goal) => {
                                    const progress = getProgress(goal)
                                    const remaining = getRemaining(goal)
                                    return (
                                        <tr key={goal.id}>
                                            <td style={ui.table.cell}>{goal.name}</td>
                                            <td style={ui.table.cellRight}>${goal.target_amount.toFixed(2)}</td>
                                            <td style={ui.table.cellRight}>${goal.current_amount.toFixed(2)}</td>
                                            <td style={ui.table.cell}>
                                                <div style={{ fontSize: 12, color: '#6b7280' }}>{progress.toFixed(0)}%</div>
                                                <div style={{ width: '100%', height: 6, background: '#e5e7eb', borderRadius: 999, overflow: 'hidden', marginTop: 4 }}>
                                                    <div style={{ width: `${Math.min(100, progress)}%`, height: '100%', background: progress >= 100 ? '#16a34a' : '#2563eb' }} />
                                                </div>
                                                <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>${remaining.toFixed(2)} left</div>
                                            </td>
                                            <td style={ui.table.cell}>{goal.target_date || '—'}</td>
                                            <td style={ui.table.cell}>
                                                <button onClick={() => onDelete(goal.id)} style={ui.actions.deleteButton}>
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