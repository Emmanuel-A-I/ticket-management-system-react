import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { mockTickets, generateNewId, priorityOptions, statusOptions } from '../utils/mockData'

function TicketForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('open')
  const [priority, setPriority] = useState('medium')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const { user } = useAuth()
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = !!id

  // Load ticket data if editing
  useEffect(() => {
    if (isEditing) {
      const ticketToEdit = mockTickets.find(ticket => ticket.id === parseInt(id))
      if (ticketToEdit) {
        setTitle(ticketToEdit.title)
        setDescription(ticketToEdit.description)
        setStatus(ticketToEdit.status)
        setPriority(ticketToEdit.priority)
      }
    }
  }, [id, isEditing])

  const validateForm = () => {
    const newErrors = {}
    
    if (!title.trim()) {
      newErrors.title = 'Title is required'
    } else if (title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters'
    }
    
    if (!description.trim()) {
      newErrors.description = 'Description is required'
    } else if (description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)

    // Simulate API call delay
    setTimeout(() => {
      if (isEditing) {
        // In a real app, this would update the ticket via API
        alert(`Ticket "${title}" updated successfully!`)
      } else {
        // In a real app, this would create a new ticket via API
        const newTicket = {
          id: generateNewId(),
          title,
          description,
          status,
          priority,
          createdAt: new Date().toISOString(),
          createdBy: user.email
        }
        alert(`Ticket "${title}" created successfully!`)
      }
      
      navigate('/dashboard')
      setLoading(false)
    }, 1000)
  }

  const handleCancel = () => {
    navigate('/dashboard')
  }

  return (
    <div>
      {/* Header with Wave */}
      <header className="hero-wave">
        <div className="container">
          <h1 style={{ color: 'white', textAlign: 'center', padding: '1rem 0' }}>
            {isEditing ? 'Edit Ticket' : 'Create New Ticket'}
          </h1>
        </div>
      </header>

      {/* Navigation */}
      <nav className="nav-desktop" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button 
          className="btn btn-secondary"
          onClick={handleCancel}
        >
          ← Back to Dashboard
        </button>
        <span style={{ color: 'white' }}>Welcome, {user?.name}</span>
      </nav>

      {/* Form */}
      <main className="container">
        <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '0 1rem' }}>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Ticket Title *
              </label>
              <input
                id="title"
                type="text"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-required="true"
                aria-invalid={!!errors.title}
                aria-describedby={errors.title ? "title-error" : undefined}
                placeholder="Enter a descriptive title"
              />
              {errors.title && (
                <div id="title-error" style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                  {errors.title}
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Description *
              </label>
              <textarea
                id="description"
                className="form-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="6"
                aria-required="true"
                aria-invalid={!!errors.description}
                aria-describedby={errors.description ? "description-error" : undefined}
                placeholder="Describe the issue or request in detail..."
              />
              {errors.description && (
                <div id="description-error" style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                  {errors.description}
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="status" className="form-label">
                  Status
                </label>
                <select
                  id="status"
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {statusOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="priority" className="form-label">
                  Priority
                </label>
                <select
                  id="priority"
                  className="form-select"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  {priorityOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : (isEditing ? 'Update Ticket' : 'Create Ticket')}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}

export default TicketForm