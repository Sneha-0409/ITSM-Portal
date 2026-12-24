
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAdminData } from '../../context/AdminDataContext.jsx';
import './TicketDetails.css';

function TicketDetails() {
    const navigate = useNavigate();
    const { ticketId } = useParams();

    const {
        tickets,
        confirmTicket,
        reopenTicket
    } = useAdminData();

    const [reopenReason, setReopenReason] = useState('');
    const [reopenError, setReopenError] = useState('');
    const [actionMessage, setActionMessage] = useState('');

    const ticket = tickets.find((item) => item.id === ticketId);

    const formatAssignmentDate = (date) => {
        if (!date) return 'Historical date unavailable';

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return 'Date unavailable';
        }

        return parsedDate.toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    };

    const handleConfirmClose = () => {
        const success = confirmTicket(ticket.id);

        if (success) {
            setActionMessage('Ticket successfully confirmed and closed.');
        }
    };

    const handleReopenTicket = () => {
        if (!reopenReason.trim()) {
            setReopenError('Please provide a reason for reopening this ticket.');
            return;
        }

        const success = reopenTicket(ticket.id, reopenReason);

        if (success) {
            setReopenReason('');
            setReopenError('');
            setActionMessage('Ticket has been reopened successfully.');
        } else {
            setReopenError('Unable to reopen this ticket. Please try again.');
        }
    };

    if (!ticket) {
        return (
            <div className="ticket-details-page">
                <button
                    className="back-to-tickets"
                    onClick={() => navigate('/my-tickets')}
                >
                    ← Back to My Tickets
                </button>

                <h2>Ticket not found</h2>
                <p>The requested ticket could not be found.</p>
            </div>
        );
    }

    return (
        <div className="ticket-details-page">

            <div className="ticket-details-heading">
                <button
                    className="back-to-tickets"
                    onClick={() => navigate('/my-tickets')}
                >
                    ← Back to My Tickets
                </button>

                <h1>Ticket Details</h1>
                <span>{ticket.id}</span>
            </div>

            <div className="ticket-info-card">
                <h2>{ticket.subject}</h2>

                <div className="ticket-info-grid">

                    <div>
                        <label>Ticket ID</label>
                        <p>{ticket.id}</p>
                    </div>

                    <div>
                        <label>Category</label>
                        <p>{ticket.category}</p>
                    </div>

                    <div>
                        <label>Priority</label>
                        <p>{ticket.priority}</p>
                    </div>

                    <div>
                        <label>Status</label>
                        <p className={`status-badge ${ticket.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {ticket.status}
                        </p>
                    </div>

                    <div>
                        <label>Created On</label>
                        <p>{ticket.createdOn}</p>
                    </div>

                </div>
            </div>

            <div className="ticket-description-card">
                <h2>Issue Description</h2>
                <p>{ticket.description}</p>
            </div>

            {ticket.resolutionNote && (
                <div className="ticket-resolution-card">
                    <h2>Resolution Details</h2>

                    <div>
                        <label>Resolution Note</label>
                        <p>{ticket.resolutionNote}</p>
                    </div>

                    <div>
                        <label>Resolved By</label>
                        <p>{ticket.resolvedBy || ticket.engineer || 'Technical Engineer'}</p>
                    </div>

                    <div>
                        <label>Resolved On</label>
                        <p>{formatAssignmentDate(ticket.resolvedAt)}</p>
                    </div>
                </div>
            )}

            <div className="ticket-assignment-card">
                <h2>Assignment Details</h2>

                <div className="assignment-grid">

                    <div>
                        <label>Assigned Technical Engineer</label>
                        <p>{ticket.engineer || ticket.assignedTo || 'Not assigned'}</p>
                    </div>

                    <div>
                        <label>Assigned Team</label>
                        <p>{ticket.assignedTeam || 'Not specified'}</p>
                    </div>

                    <div>
                        <label>Assigned On</label>
                        <p>
                            {ticket.engineer || ticket.assignedTo
                                ? formatAssignmentDate(ticket.assignedAt)
                                : 'Not assigned'}
                        </p>
                    </div>

                </div>
            </div>

            {ticket.status === 'Awaiting Confirmation' && (
                <div className="employee-confirmation-card">
                    <h2>Verify Resolution</h2>

                    <p>
                        The Technical Engineer has marked this ticket as resolved.
                        Please verify whether the issue has actually been fixed.
                    </p>

                    <div className="employee-confirmation-actions">
                        <button
                            className="confirm-close-button"
                            onClick={handleConfirmClose}
                        >
                            Confirm & Close
                        </button>
                    </div>

                    <div className="employee-reopen-section">
                        <h3>Issue still not resolved?</h3>

                        <p>
                            Provide a reason to reopen the ticket and send it
                            back for further investigation.
                        </p>

                        <textarea
                            value={reopenReason}
                            onChange={(event) => {
                                setReopenReason(event.target.value);
                                setReopenError('');
                            }}
                            placeholder="Explain why the issue is still unresolved..."
                            rows={4}
                        />

                        {reopenError && (
                            <p className="employee-reopen-error">
                                {reopenError}
                            </p>
                        )}

                        <button
                            className="reopen-ticket-button"
                            onClick={handleReopenTicket}
                        >
                            Reopen Ticket
                        </button>
                    </div>
                </div>
            )}

            {actionMessage && (
                <div className="employee-action-message">
                    {actionMessage}
                </div>
            )}

            <div className="ticket-activity-card">
                <h2>Ticket Activity</h2>

                <div className="activity-timeline">
                    {(ticket.activity || []).map((item, index) => (
                        <div className="activity-item" key={index}>

                            <div className="activity-marker"></div>

                            <div className="activity-content">
                                <h3>{item.action}</h3>

                                <span>
                                    {item.date} | {item.time}
                                </span>

                                <p>{item.description}</p>
                            </div>

                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default TicketDetails;
