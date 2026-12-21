
import './AllTickets.css';
import { useState } from 'react';

import {
    Ticket,
    Clock,
    RefreshCw,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

function AllTickets() {

    const technicalEngineers = [
        "Amit Verma",
        "Priya Singh",
        "Rahul Sharma",
        "Ankit Gupta",
        "Neha Patel"
    ];

    const [tickets, setTickets] = useState([
        {
            id: 'INC-1025',
            subject: 'Network connectivity issue',
            category: 'Network',
            priority: 'High',
            status: 'Open',
            engineer: 'Amit Verma',
            createdOn: '15/12/2026'
        },
        {
            id: 'INC-1026',
            subject: 'Printer not working',
            category: 'Hardware',
            priority: 'Medium',
            status: 'Resolved',
            engineer: 'Amit Verma',
            createdOn: '12/12/2026'
        },
        {
            id: 'INC-1027',
            subject: 'Email access issue',
            category: 'Software',
            priority: 'Critical',
            status: 'In Progress',
            engineer: 'Priya Singh',
            createdOn: '17/12/2026'
        }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [priorityFilter, setPriorityFilter] = useState('All Priorities');
    const [categoryFilter, setCategoryFilter] = useState('All Categories');
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [selectedEngineer, setSelectedEngineer] = useState('');


    const filteredTickets = tickets.filter((ticket) => {

        const matchesSearch =
            ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.subject.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === 'All Status' ||
            ticket.status === statusFilter;

        const matchesPriority =
            priorityFilter === 'All Priorities' ||
            ticket.priority === priorityFilter;

        const matchesCategory =
            categoryFilter === 'All Categories' ||
            ticket.category === categoryFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority &&
            matchesCategory
        );
    });

    const handleReassign = () => {
        if (!selectedEngineer) {
            alert('Please select a technical engineer.');
            return;
        }

        const updatedTickets = tickets.map((ticket) =>
            ticket.id === selectedTicket.id
                ? { ...ticket, engineer: selectedEngineer }
                : ticket
        );

        setTickets(updatedTickets);

        setSelectedTicket({
            ...selectedTicket,
            engineer: selectedEngineer
        });

        alert('Technical Engineer assigned successfully!');
    };

    return (
        <div className="admin-all-tickets-page">
            <h1>All Tickets</h1>
            <p>Manage and monitor all IT service tickets.</p>


            <div className="all-tickets-stats">

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon total">
                        <Ticket size={25} />
                    </div>
                    <div>
                        <p>Total Tickets</p>
                        <h2>12</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon open">
                        <Clock size={25} />
                    </div>
                    <div>
                        <p>Open</p>
                        <h2>3</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon progress">
                        <RefreshCw size={25} />
                    </div>
                    <div>
                        <p>In Progress</p>
                        <h2>2</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon resolved">
                        <CheckCircle size={25} />
                    </div>
                    <div>
                        <p>Resolved</p>
                        <h2>5</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon pending">
                        <AlertCircle size={25} />
                    </div>
                    <div>
                        <p>Pending</p>
                        <h2>2</h2>
                    </div>
                </div>

            </div>


            <div className="all-tickets-filters">

                <div className="ticket-search">
                    <input
                        type="text"
                        placeholder="Search by Ticket ID or Subject..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option>All Status</option>
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Pending</option>
                </select>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option>All Priorities</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>Critical</option>
                </select>

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                >
                    <option>All Categories</option>
                    <option>Hardware</option>
                    <option>Software</option>
                    <option>Others</option>
                </select>

            </div>


            <div className="admin-all-tickets-table-card">

                <div className="all-tickets-table-header">
                    <h2>All Tickets</h2>
                    <span>Showing {filteredTickets.length} tickets</span>
                </div>

                <div className="all-tickets-table-container">
                    <table className="all-tickets-table">

                        <thead>
                            <tr>
                                <th>Ticket ID</th>
                                <th>Subject</th>
                                <th>Category</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Assigned Engineer</th>
                                <th>Created On</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredTickets.map((ticket) => (
                                <tr key={ticket.id}>
                                    <td>{ticket.id}</td>
                                    <td>{ticket.subject}</td>
                                    <td>{ticket.category}</td>

                                    <td>
                                        <span className={`priority-${ticket.priority.toLowerCase()}`}>
                                            {ticket.priority}
                                        </span>
                                    </td>

                                    <td>
                                        <span className={
                                            ticket.status === 'Open'
                                                ? 'status-open'
                                                : ticket.status === 'Resolved'
                                                    ? 'status-resolved'
                                                    : ticket.status === 'In Progress'
                                                        ? 'status-progress'
                                                        : 'status-pending'
                                        }>
                                            {ticket.status}
                                        </span>
                                    </td>

                                    <td>{ticket.engineer}</td>
                                    <td>{ticket.createdOn}</td>

                                    <td>
                                        <button
                                            className="ticket-view-btn"
                                            onClick={() => {
                                                setSelectedTicket(ticket);
                                                setSelectedEngineer(ticket.engineer || '');
                                            }}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredTickets.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="no-tickets">
                                        No tickets found.
                                    </td>
                                </tr>
                            )}
                         
                        </tbody>

                    </table>
                </div>

            </div>

            {selectedTicket && (
                <div className="ticket-details-overlay">
                    <div className="ticket-details-panel">

                        <div className="ticket-details-header">
                            <h2>Ticket Details</h2>

                            <button
                                className="close-details-btn"
                                onClick={() => setSelectedTicket(null)}
                            >
                                ×
                            </button>
                        </div>

                        <p><strong>Ticket ID:</strong> {selectedTicket.id}</p>
                        <p><strong>Subject:</strong> {selectedTicket.subject}</p>
                        <p><strong>Category:</strong> {selectedTicket.category}</p>
                        <p><strong>Priority:</strong> {selectedTicket.priority}</p>
                        <p><strong>Status:</strong> {selectedTicket.status}</p>
                        <p><strong>Assigned Engineer:</strong> {selectedTicket.engineer}</p>

                        <div className="assign-engineer-section">
                            <label htmlFor="engineer">Reassign Technical Engineer</label>

                            <select
                                id="engineer"
                                value={selectedEngineer}
                                onChange={(e) => setSelectedEngineer(e.target.value)}
                            >
                                <option value="">Select an Engineer</option>

                                {technicalEngineers.map((engineer) => (
                                    <option key={engineer} value={engineer}>
                                        {engineer}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            className="reassign-btn"
                            onClick={handleReassign}
                            disabled={
                                !selectedEngineer ||
                                selectedEngineer === selectedTicket.engineer
                            }
                        >
                            Reassign Ticket
                        </button>

                        <p><strong>Created On:</strong> {selectedTicket.createdOn}</p>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AllTickets;
