import { tickets } from '../data/tickets.js';
import './TicketDetails.css';

import { useParams, useNavigate } from 'react-router-dom';

function TicketDetails() {
    const navigate = useNavigate();
    const { ticketId } = useParams();
    const ticket = tickets.find((item) => item.id === ticketId);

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
                        <p className={`status-badge ${ticket.status.toLowerCase().replace(' ', '-')}`}>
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

            <div className="ticket-assignment-card">
                <h2>Assignment Details</h2>

                <div className="assignment-grid">
                    <div>
                        <label>Assigned Technical Engineer</label>
                        <p>{ticket.assignedTo}</p>
                    </div>

                    <div>
                        <label>Assigned Team</label>
                        <p>{ticket.assignedTeam}</p>
                    </div>
                </div>
            </div>

            <div className="ticket-activity-card">
                <h2>Ticket Activity</h2>

                <div className="activity-timeline">
                    {ticket.activity.map((item, index) => (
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