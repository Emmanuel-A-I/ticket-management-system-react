import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import TicketGrid from './TicketGrid'
import { mockTickets } from '../utils/mockData'

function Dashboard() {
  const [tickets, setTickets] = useState([])
  const [filter, setFilter] = useState('all')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // Load mock tickets on component mount
  useEffect(() => {
    setTickets(mockTickets)
  }, [])

  const filteredTickets = filter === 'all' 
    ? tickets 
    : tickets.filter(ticket => ticket.status === filter)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleCreateTicket = () => {
    navigate('/tickets/new')
  }

  const handleUpdateTicket = (ticket) => {
    navigate(`/tickets/edit/${ticket.id}`)
  }

  const handleDeleteTicket = (ticketId) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      setTickets(tickets.filter(ticket => ticket.id !== ticketId))
    }
  }

  return (
    <div>
      {/* Header with Wave */}
      <header className="hero-wave">
        <div className="container">
          <h1 style={{ color: 'white', textAlign: 'center', padding: '1rem 0' }}>
            Ticket Dashboard
          </h1>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="nav-mobile">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'white', fontWeight: 'bold' }}>Welcome, {user?.name}</span>
          <button 
            className="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            ☰
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div id="mobile-menu" style={{ marginTop: '1rem' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleCreateTicket}
              style={{ width: '100%', marginBottom: '0.5rem' }}
            >
              Create Ticket
            </button>
            <select 
              className="form-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={{ width: '100%', marginBottom: '0.5rem' }}
            >
              <option value="all">All Tickets</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            <button 
              className="btn btn-secondary" 
              onClick={handleLogout}
              style={{ width: '100%' }}
            >
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* Desktop Navigation */}
      <nav className="nav-desktop">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <span style={{ color: 'white' }}>Welcome, {user?.name}</span>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleCreateTicket}
            >
              Create Ticket
            </button>
            
            <select 
              className="form-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={{ minWidth: '120px' }}
            >
              <option value="all">All Tickets</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
            
            <button 
              className="btn btn-secondary" 
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container">
        <div style={{ padding: '2rem 0' }}>
          <TicketGrid 
            tickets={filteredTickets}
            onUpdate={handleUpdateTicket}
            onDelete={handleDeleteTicket}
          />
          
          {filteredTickets.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
              <p>No tickets found. Create your first ticket to get started!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard