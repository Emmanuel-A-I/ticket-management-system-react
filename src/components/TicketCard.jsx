import { useState } from 'react'

const TicketCard = ({ ticket, onUpdate, onDelete }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  
  const statusColors = {
    open: 'status-open',
    in_progress: 'status-in-progress', 
    closed: 'status-closed'
  }

  const priorityLabels = {
    low: 'Low',
    medium: 'Medium', 
    high: 'High'
  }

  const statusLabels = {
    open: 'Open',
    in_progress: 'In Progress',
    closed: 'Closed'
  }

  return (
    <article 
      className={`ticket-card ${statusColors[ticket.status]}`}
      aria-labelledby={`ticket-title-${ticket.id}`}
    >
      <header className="flex justify-between items-start mb-3">
        <h3 
          id={`ticket-title-${ticket.id}`}
          className="text-lg font-semibold"
          style={{ margin: 0 }}
        >
          {ticket.title}
        </h3>
        <div className="flex gap-2">
          <span className={`status-badge ${statusColors[ticket.status]}`}>
            {statusLabels[ticket.status]}
          </span>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-white/50 rounded"
            aria-expanded={!isCollapsed}
            aria-controls={`ticket-details-${ticket.id}`}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              fontSize: '1.2rem'
            }}
          >
            {isCollapsed ? '▼' : '▲'}
          </button>
        </div>
      </header>
      
      {!isCollapsed && (
        <div id={`ticket-details-${ticket.id}`}>
          <p className="text-gray-700 mb-3" style={{ marginBottom: '1rem' }}>
            {ticket.description}
          </p>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            fontSize: '0.875rem',
            borderTop: '1px solid rgba(0,0,0,0.1)',
            paddingTop: '0.75rem'
          }}>
            <div>
              <span style={{ fontWeight: '600' }}>
                Priority: {priorityLabels[ticket.priority]}
              </span>
              <br />
              <span style={{ color: '#666', fontSize: '0.8rem' }}>
                Created: {new Date(ticket.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => onUpdate(ticket)}
                className="btn btn-primary"
                style={{ 
                  padding: '0.375rem 0.75rem',
                  fontSize: '0.875rem'
                }}
                aria-label={`Edit ticket: ${ticket.title}`}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(ticket.id)}
                className="btn btn-secondary"
                style={{ 
                  padding: '0.375rem 0.75rem',
                  fontSize: '0.875rem',
                  backgroundColor: '#000000'
                }}
                aria-label={`Delete ticket: ${ticket.title}`}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

export default TicketCard