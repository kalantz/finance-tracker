import { useEffect, useState } from "react"
import api from "../api/client"
import * as ui from "../styles/uiStyles"

type summary = {
    total_income: number
    total_expenses: number
    total_debt_remaining: number
    net_savings: number
}

export default function DashboardPage() {
    const [summary, setSummary] = useState<summary | null>(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadSummary() {
            try {
                const res = await api.get('/summary')
                setSummary(res.data)
            } catch {
                setError('Could not load summary data')
            } finally {
                setLoading(false)
            }
        }

        loadSummary()
    }, [])

    if (loading) return <p style={{ padding: 24}}>Loading Dashboard...</p>
    if (error) return <p style={{ padding: 24, color: 'crimson' }}>{error}</p>
    if (!summary) return <p style={{ padding: 24}}>No summary data yet</p>

    return (
        <main style={ui.page()}>
            <h1>Dashboard</h1>
            <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                <StatCard label="Total Income" value={summary.total_income} color="#0f766e" />
                <StatCard label="Total Expenses" value={summary.total_expenses} color="#b45309" />
                <StatCard label="Total Debt Remaining" value={summary.total_debt_remaining} color="#be123c" />
                <StatCard label="Net Savings" value={summary.net_savings} color="#1d4ed8" />
            </div>
        </main>
    )
}

function StatCard({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <section style={ui.card}>
            <p style={{ margin: 0, color: '#555' }}>{label}</p>
            <h2 style={{ margin: '8px 0 0', color, fontVariantNumeric: 'tabular-nums' }}>
                ${value.toLocaleString(undefined, { minimumFractionDigits: 2,})}
            </h2>
        </section>
    )
}