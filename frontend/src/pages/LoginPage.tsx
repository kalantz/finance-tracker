import { useState } from "react"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import api from "../api/client"
import { setToken } from "../auth/token"
import * as ui from "../styles/uiStyles"

export default function LoginPage() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    async function onSubmit(event: FormEvent) {
        event.preventDefault()
        setError("")

        try {
            const body = new URLSearchParams()
            body.append('username', email)
            body.append('password', password)

            const response = await api.post('/auth/token', body, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            })

            setToken(response.data.access_token)
            navigate("/dashboard")
        } catch (err) {
            if (axios.isAxiosError(err)) {
                if (!err.response) {
                    setError("Cannot reach backend API. Make sure FastAPI is running on http://127.0.0.1:8000")
                    return
                }
                if (err.response.status === 401) {
                    setError("Invalid email or password")
                    return
                }
                setError(`Login failed (${err.response.status})`)
                return
            }
            setError("Login failed. Please try again.")
        }
    }

    return (
        <main style={ui.page(460)}>
            <section
                style={{ ...ui.card, padding: 20}}
            >
                <h1 style={{ color: '#111827'}}>Finance Tracker Login</h1>
                <form onSubmit={onSubmit} style={{ ...ui.form.grid, gap: 12 }}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={ui.form.input}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={ui.form.input}
                    required
                />
                <button type="submit" style={ui.form.button}>
                    Login
                </button>
                </form>
                {error ? <p style={{ color: 'crimson', marginBottom: 0 }}>{error}</p> : null}
                <p style={{ marginBottom: 0 }}>
                    Don't have an account? <Link to="/register" style={{ color: '#2563eb'}}>Register</Link>
                </p>
            </section>
        </main>
    )
}