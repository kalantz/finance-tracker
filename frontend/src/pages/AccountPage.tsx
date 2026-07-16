import { useState, useEffect } from 'react'
import axios from 'axios'
import api from '../api/client'
import { clearToken } from '../auth/token'
import * as ui from '../styles/uiStyles'

export default function AccountPage() {
    const [currentEmail, setCurrentEmail] = useState('')
    const [newEmail, setNewEmail] = useState('')
    const [currentPassword, setCurrentPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmNewPassword, setConfirmNewPassword] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function loadAccount() {
            try {
                const response = await api.get('/auth/me')
                setCurrentEmail(response.data.email)
            } catch {
                setError('Unable to load account information')
            }
        }

        loadAccount()
    }, [])

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setMessage('')
        setError('')

        if (newPassword && newPassword !== confirmNewPassword) {
            setError('New passwords do not match')
            return
        }

        setLoading(true)
        try {
            await api.put('/auth/me', {
                current_password: currentPassword,
                new_email: newEmail || undefined,
                new_password: newPassword || undefined,
            })

            setMessage('Account updated successfully')
            setCurrentPassword('')
            setNewPassword('')
            setConfirmNewPassword('')
        } catch (err) {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 401) {
                    setError('Current password is incorrect')
                } else {
                    setError('Unable to update account')
                }
            } else {
                setError('Unable to update account')
            }
        } finally {
            setLoading(false)
        }
    }

    async function onDelete() {
        if (!window.confirm('Deleteyour account permanently?')) {
            return
        }

        try {
            await api.delete('/auth/me', {
                data: { current_password: currentPassword},
            })

            clearToken()
            window.location.href = '/login'
        } catch (err) {
            if (axios.isAxiosError(err) && err.response?.status === 401) {
                setError('Current password is incorrect')
                return
            }

            setError('Unable to delete account')
        }
    }

    return (
        <main style={ui.page(560)}>
            <section style={{ ...ui.card, padding: 20}}>
                <h1 style={{ marginTop: 0 }}>Account Settings</h1>

                <form onSubmit={onSubmit} style={{ ...ui.form.grid, gap: 12}}>
                    <label style={{ display: 'grid', gap: 6}}>
                        <span>Current Email</span>
                        <input
                            type="text"
                            value={currentEmail}
                            readOnly
                            style={{ ...ui.form.input, background: '#f9fafb', color: 'black' }}
                        />
                    </label>

                    <label style={{ display: 'grid', gap: 6}}>
                        <span>New Email</span>
                        <input
                            type="email"
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                            style={ui.form.input}
                            placeholder="Leave blank to keep current email"
                        />
                    </label>

                    <label style={{ display: 'grid', gap: 6}}>
                        <span>Current Password</span>
                        <input
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            style={ui.form.input}
                        />
                    </label>

                    <label style={{ display: 'grid', gap: 6}}>
                        <span>New Password</span>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            style={ui.form.input}
                        />
                    </label>

                    <label style={{ display: 'grid', gap: 6}}>
                        <span>Confirm New Password</span>
                        <input
                            type="password"
                            value={confirmNewPassword}
                            onChange={(e) => setConfirmNewPassword(e.target.value)}
                            style={ui.form.input}
                        />
                    </label>

                    <button type="submit" style={ui.form.button}>
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                        type='button'
                        onClick={onDelete}
                        style={{ ...ui.actions.deleteButton, padding: '10px 14px'}}
                    >
                        Delete Account
                    </button>
                </form>

                {message ? <p style={{ color: 'green', marginTop: 8 }}>{message}</p> : null}
                {error ? <p style={{ color: 'crimson', marginTop: 8 }}>{error}</p> : null}
            </section>
        </main>
    )
}