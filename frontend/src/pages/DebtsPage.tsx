import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import api from '../api/client'
import * as ui from '../styles/uiStyles'

type Debt = {
    id: number
    creditor_name: string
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
    const [totalAmount, setTotalAmount] = useState('')
    const [remainingAmount, setRemainingAmount] = useState('')
    const [minimumPayment, setMinimumPayment] = useState('')
    const [interestRate, setInterestRate] = useState('')
    const [dueDate, setDueDate] = useState('')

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
                total_amount: Number(totalAmount),
                remaining_amount: Number(remainingAmount),
                minimum_payment: minimumPayment ? Number(minimumPayment) : null,
                interest_rate: interestRate ? Number(interestRate) : null,
                due_date: dueDate || null,
            })

            setCreditorName('')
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
                                <th style={ui.table.headerCell}>Creditor</th>
                                <th style={ui.table.headerCellRight}>Total</th>
                                <th style={ui.table.headerCellRight}>Remaining</th>
                                <th style={ui.table.headerCellRight}>Min Payment</th>
                                <th style={ui.table.headerCellRight}>Rate %</th>
                                <th style={ui.table.headerCell}>Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((d) => (
                                <tr key={d.id}>
                                    <td style={ui.table.cellTruncate}>
                                        {d.creditor_name}
                                    </td>
                                    <td style={ui.table.cellRight}>
                                        ${d.total_amount.toFixed(2)}
                                    </td>
                                    <td style={ui.table.cellRight}>
                                        ${d.remaining_amount.toFixed(2)}
                                    </td>
                                    <td style={ui.table.cellRight}>
                                        {d.minimum_payment != null ? `$${d.minimum_payment.toFixed(2)}` : '-'}
                                    </td>
                                    <td style={ui.table.cellRight}>
                                        {d.interest_rate != null ? `${d.interest_rate.toFixed(2)}%` : '-'}
                                    </td>
                                    <td style={ui.table.cellNowrap}>
                                        {d.due_date ?? '-'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    )
}
