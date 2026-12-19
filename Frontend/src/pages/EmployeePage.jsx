import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmployeePage.css';
import { tickets } from '../data/tickets.js';

import {
    Ticket,
    RefreshCw,
    Hourglass,
    CircleCheck,
    Plus,
    Laptop,
    Download,
    Monitor,
    ChevronRight,
    ArrowRight,
    Headphones,
    Headset,
    CalendarDays
} from 'lucide-react';

function Employee() {

    const [selectedDate, setSelectedDate] = useState(new Date());
    const dateInputRef = useRef(null);
    const navigate = useNavigate();

    const totalTickets = tickets.length;

    const inProgressTickets = tickets.filter(
        (ticket) => ticket.status === 'In Progress'
    ).length;

    const pendingTickets = tickets.filter(
        (ticket) => ticket.status === 'Pending'
    ).length;

    const resolvedTickets = tickets.filter(
        (ticket) => ticket.status === 'Resolved'
    ).length;

    return (
                <main className="dashboard-content">
                    <div className="dashboard-page-heading">
                        <h1>Employee Dashboard</h1>

                        <div className="dashboard-date">

                            <CalendarDays
                                size={25}
                                onClick={() => dateInputRef.current?.showPicker()}
                                className="calendar-icon"
                            />

                            <input
                                ref={dateInputRef}
                                id="dashboard-date-input"
                                type="date"
                                value={selectedDate.toLocaleDateString('en-CA')}
                                max={new Date().toLocaleDateString('en-CA')}
                                onChange={(e) => {
                                    const [year, month, day] = e.target.value.split('-').map(Number);
                                    setSelectedDate(new Date(year, month - 1, day));
                                }}
                            />
                        </div>

                    </div>

                    <div className="welcome-section">
                        <div className="dash-divider"></div>
                        <p className="welcome-msg">
                            Welcome Back, Sneha!
                        </p>
                    </div>


                    {/* Ticket Summary Cards */}
                    <div className="ticket-summary">

                        <div className="summary-card tickets-card"
                        onClick={() => navigate('/my-tickets')}
                        >
                            <Ticket className="summary-icon" />
                            <div className="summary-details">
                                <h3>My Tickets</h3>
                                <p>{totalTickets}</p>
                            </div>
                        </div>

                        <div className="summary-card progress-card"
                        onClick={() => navigate('/my-tickets', {
                            state: { status: 'In Progress' }
                        })}
                        >
                            <RefreshCw className="summary-icon" />
                            <div className="summary-details">
                                <h3>In Progress</h3>
                                <p>{inProgressTickets}</p>
                            </div>
                        </div>

                        <div className="summary-card pending-card"
                        onClick={() => navigate('/my-tickets', {
                            state: { status: 'Pending' }
                        })}
                        >
                            <Hourglass className="summary-icon" />
                            <div className="summary-details">
                                <h3>Pending</h3>
                                <p>{pendingTickets}</p>
                            </div>
                        </div>

                        <div className="summary-card resolved-card"
                        onClick={() => navigate('/my-tickets', {
                            state: { status: 'Resolved' }
                        })}
                        >
                            <CircleCheck className="summary-icon" />
                            <div className="summary-details">
                                <h3>Resolved</h3>
                                <p>{resolvedTickets}</p>
                            </div>
                        </div>

                    </div>

                    <div className="dashboard-lower-section">

                        <div className="recent-tickets-card">

                            <div className="section-heading">

                                <div className="heading-left">
                                    <Ticket size={25} />
                                    <h2>My Recent Tickets</h2>
                                </div>

                        <button
                            className="view-all-btn"
                            onClick={() => navigate('/my-tickets')}
                        >
                            View All Tickets
                            <ArrowRight size={20} />
                        </button>

                            </div>

                            <table className="recent-tickets-table">

                                <thead>
                                    <tr>
                                        <th>Ticket ID</th>
                                        <th>Subject</th>
                                        <th>Category</th>
                                        <th>Status</th>
                                        <th>Last Updated</th>
                                    </tr>
                                </thead>

                                <tbody>

                            {tickets.map((ticket) => (
                                <tr
                                    key={ticket.id}
                                    onClick={() => navigate(`/my-tickets/${ticket.id}`)}
                                    className="clickable-ticket-row"
                                >
                                    <td>{ticket.id}</td>
                                    <td>{ticket.subject}</td>
                                    <td>{ticket.category}</td>
                                    <td>
                                        <span className={`status ${ticket.status.toLowerCase().replace(' ', '-')}`}>
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td>{ticket.createdOn}</td>
                                </tr>
                            ))}
                                </tbody>

                            </table>
                        </div>

                        <div className="quick-actions-card">

                            <div className="section-heading">
                                <div className="heading-left">
                                    <Headphones size={25} />
                                    <h2>Explore IT Services</h2>
                                </div>
                            </div>

                    <div className="quick-actions-grid">

                        <div className="quick-action">
                            <Plus size={35} />
                            <span>Raise Service Requests</span>
                            <p>Submit requests for IT services and requirements.</p>
                        </div>

                        <div className="quick-action">
                            <Laptop size={35} />
                            <span>Report IT Issues</span>
                            <p>Report technical problems and track their resolution.</p>
                        </div>

                        <div className="quick-action">
                            <Monitor size={35} />
                            <span>Manage IT Assets</span>
                            <p>View your assigned IT assets and their details.</p>
                        </div>

                        <div className="quick-action">
                            <Headset size={35} />
                            <span>Knowledge & Support</span>
                            <p>Explore FAQs, troubleshooting guides and support.</p>
                        </div>

                    </div>

                        </div>

                    </div>

                </main>
    );
}

export default Employee;