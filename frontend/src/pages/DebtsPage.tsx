import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import api from '../api/client'
import * as ui from '../styles/uiStyles'

type Debt = {
    id: number
    creditor_name: string
    description?: string | null
    total_amount: number
    remaining_amount: number
    minimum_payment?: number | null
    interest_rate?: number | null
    due_date?: string | null
}

export default function DebtsPage() {
    const [items, setItems] = useState<Debt[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [creditorName, setCreditorName] = useState('')
    const [description, setDescription] = useState('')
    const [totalAmount, setTotalAmount] = useState('')
    const [remainingAmount, setRemainingAmount] = useState('')
    const [minimumPayment, setMinimumPayment] = useState('')
    const [interestRate, setInterestRate] = useState('')
    const [dueDate, setDueDate] = useState('')

    const [editingId, setEditingId] = useState<number | null>(null)
    const [editCreditorName, setEditCreditorName] = useState('')
    const [editDescription, setEditDescription] = useState('')
    const [editTotalAmount, setEditTotalAmount] = useState('')
    const [editRemainingAmount, setEditRemainingAmount] = useState('')
    const [editMinimumPayment, setEditMinimumPayment] = useState('')
    const [editInterestRate, setEditInterestRate] = useState('')
    const [editDueDate, setEditDueDate] = useState('')

    async function loadDebts() {
        try {
            const res = await api.get('/debts')
            setItems(res.data)
        } catch {
            setError('Could not load debts')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadDebts()
    }, [])

    async function onSubmit(e: FormEvent) {
        e.preventDefault()
        setError('')

        try {
            await api.post('/debts', {
                creditor_name: creditorName,
                description: description || null,
                total_amount: Number(totalAmount),
                remaining_amount: Number(remainingAmount),
                minimum_payment: minimumPayment ? Number(minimumPayment) : null,
                interest_rate: interestRate ? Number(interestRate) : null,
                due_date: dueDate || null,
            })

            setCreditorName('')
            setDescription('')
            setTotalAmount('')
            setRemainingAmount('')
            setMinimumPayment('')
            setInterestRate('')
            setDueDate('')

            await loadDebts()
        } catch {
            setError('Could not create debt')
        }
    }

    function startEdit(d: Debt) {
        setEditingId(d.id)
        setEditCreditorName(d.creditor_name)
        setEditDescription(d.description ?? '')
        setEditTotalAmount(String(d.total_amount))
        setEditRemainingAmount(String(d.remaining_amount))
        setEditMinimumPayment(d.minimum_payment != null ? String(d.minimum_payment) : '')
        setEditInterestRate(d.interest_rate != null ? String(d.interest_rate) : '')
        setEditDueDate(d.due_date ?? '')
    }

    function cancelEdit() {
        setEditingId(null)
    }

    async function saveEdit(id: number) {
        try {
            await api.put(`/debts/${id}`, {
                creditor_name: editCreditorName,
                description: editDescription || null,
                total_amount: Number(editTotalAmount),
                remaining_amount: Number(editRemainingAmount),
                minimum_payment: editMinimumPayment ? Number(editMinimumPayment) : null,
                interest_rate: editInterestRate ? Number(editInterestRate) : null,
                due_date: editDueDate || null,
            })
            setEditingId(null)
            await loadDebts()
        } catch {
            setError('Could not update debt')
        }
    }

    async function onDelete(id: number) {
        setError('')
        try {
            await api.delete(`/debts/${id}`)
            await loadDebts()
        } catch {
            setError('Could not delete debt')
        }
    }

    return (
        <main style={ui.page()}>
            <h1>Debts</h1>

            <form onSubmit={onSubmit} style={ui.form.grid}>
                <input
                    placeholder="Creditor Name"
                    value={creditorName}
                    onChange={e => setCreditorName(e.target.value)}
                    required
                />

                <input
                    placeholder="Description (e.g., credit card, student loan, etc.)"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Total Amount"
                    value={totalAmount}
                    onChange={e => setTotalAmount(e.target.value)}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Remaining Amount"
                    value={remainingAmount}
                    onChange={e => setRemainingAmount(e.target.value)}
                    required
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Minimum Payment (optional)"
                    value={minimumPayment}
                    onChange={e => setMinimumPayment(e.target.value)}
                />

                <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Interest Rate (optional)"
                    value={interestRate}
                    onChange={e => setInterestRate(e.target.value)}
                />

                <input
                    type="date"
                    placeholder="Due Date (optional)"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                />

                <button type="submit" style={ui.form.button}>
                    Add Debt
                </button>
            </form>

            {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}
            {loading ? (<p>Loading...</p>) : null}

            {!loading && (
                <div style={ui.table.wrapper}>
                    <table style={ui.table.table}>
                        <thead>
                            <tr>
                                <th style={{ ...ui.table.headerCell, width: '16%' }}>Creditor</th>
                                <th style={{ ...ui.table.headerCell, width: '21%' }}>Description</th>
                                <th style={{ ...ui.table.headerCellRight, width: '10%' }}>Total</th>
                                <th style={{ ...ui.table.headerCellRight, width: '10%' }}>Remaining</th>
                                <th style={{ ...ui.table.headerCellRight, width: '10%' }}>Min Payment</th>
                                <th style={{ ...ui.table.headerCellRight, width: '10%' }}>Rate %</th>
                                <th style={{ ...ui.table.headerCell, width: '10%' }}>Due Date</th>
                                <th style={{ ...ui.table.headerCell, width: '13%' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((d) => (
                                editingId === d.id ? (
                                    <tr key={d.id}>
                                        <td style={ui.table.cell}>
                                            <input value={editCreditorName} onChange={(e) => setEditCreditorName(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.table.cell}>
                                            <input value={editDescription} onChange={(e) => setEditDescription(e.target.value)} style={ui.actions.editInput} placeholder="Optional note" />
                                        </td>
                                        <td style={ui.table.cellRight}>
                                            <input type="number" step="0.01" min="0" value={editTotalAmount} onChange={(e) => setEditTotalAmount(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.table.cellRight}>
                                            <input type="number" step="0.01" min="0" value={editRemainingAmount} onChange={(e) => setEditRemainingAmount(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.table.cellRight}>
                                            <input type="number" step="0.01" min="0" value={editMinimumPayment} onChange={(e) => setEditMinimumPayment(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.table.cellRight}>
                                            <input type="number" step="0.01" min="0" value={editInterestRate} onChange={(e) => setEditInterestRate(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.table.cell}>
                                            <input type="date" value={editDueDate} onChange={(e) => setEditDueDate(e.target.value)} style={ui.actions.editInput} />
                                        </td>
                                        <td style={ui.actions.cell}>
                                            <button style={ui.actions.button} onClick={() => saveEdit(d.id)}>Save</button>
                                            <button style={ui.actions.button} onClick={cancelEdit}>Cancel</button>
                                        </td>
                                    </tr>
                                ) : (
                                    <tr key={d.id}>
                                        <td style={ui.table.cellTruncate}>{d.creditor_name}</td>
                                        <td style={{ ...ui.table.cellWrap, color: d.description ? '#111827' : '#9ca3af'}}>
                                            {d.description || '—'}
                                        </td>
                                        <td style={ui.table.cellRight}>{d.total_amount.toFixed(2)}</td>
                                        <td style={ui.table.cellRight}>{d.remaining_amount.toFixed(2)}</td>
                                        <td style={ui.table.cellRight}>{d.minimum_payment != null ? d.minimum_payment.toFixed(2) : '-'}</td>
                                        <td style={ui.table.cellRight}>{d.interest_rate != null ? d.interest_rate.toFixed(2) : '-'}</td>
                                        <td style={ui.table.cellNowrap}>{d.due_date}</td>
                                        <td style={ui.actions.cell}>
                                            <button style={ui.actions.button} onClick={() => startEdit(d)}>Edit</button>
                                            <button style={ui.actions.button} onClick={() => onDelete(d.id)}>Delete</button>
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
