import { NavLink, useNavigate } from 'react-router-dom'
import { clearToken } from '../auth/token'
import * as ui from '../styles/uiStyles'

export default function NavBar() {
  const navigate = useNavigate()

  function onLogout() {
    clearToken()
    navigate('/login', { replace: true })
  }

  return (
    <nav style={ui.nav.bar}>
        <div style={ui.nav.links}>
            <NavLink to="/dashboard" style={ui.nav.link}>Dashboard</NavLink>
            <NavLink to="/transactions" style={ui.nav.link}>Transactions</NavLink>
            <NavLink to="/debts" style={ui.nav.link}>Debts</NavLink>
            <NavLink to="/budgets" style={ui.nav.link}>Budgets</NavLink>
            <NavLink to="/savings" style={ui.nav.link}>Savings</NavLink>
            <NavLink to="/account" style={ui.nav.link}>Account</NavLink>
        </div>
        <button onClick={onLogout} style={ui.nav.logoutButton}>Logout</button>
    </nav>
  )
}