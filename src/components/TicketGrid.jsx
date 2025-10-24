import TicketCard from './TicketCard'

function TicketGrid({ tickets, onUpdate, onDelete }) {
  return (
    <div className="ticket-grid">
      {tickets.map(ticket => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default TicketGrid