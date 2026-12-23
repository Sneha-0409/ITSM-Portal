
import './AllTickets.css';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdminData } from '../../context/AdminDataContext.jsx';

import {
    Ticket,
    Clock,
    RefreshCw,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

function AllTickets() {

    const location = useLocation();

    const {
        engineers,
        setEngineers,
        tickets,
        setTickets,
        setAssignmentHistory
    } = useAdminData();

    const totalTickets = tickets.length;

    const openTickets = tickets.filter(
        (ticket) => ticket.status === 'Open'
    ).length;

    const inProgressTickets = tickets.filter(
        (ticket) => ticket.status === 'In Progress'
    ).length;

    const resolvedTickets = tickets.filter(
        (ticket) => ticket.status === 'Resolved'
    ).length;

    const onHoldTickets = tickets.filter(
        (ticket) => ticket.status === 'On Hold'
    ).length;

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState(
        location.state?.statusFilter || 'All Status'
    );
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
        if (!selectedTicket) {
            return;
        }

        const previousEngineer = selectedTicket.engineer;
        const newEngineer = selectedEngineer;

        // Do nothing if the assignment has not changed
        if (previousEngineer === newEngineer) {
            return;
        }

        // Validate engineer availability
        if (newEngineer) {
            const engineer = engineers.find(
                (engineer) => engineer.name === newEngineer
            );

            if (!engineer || engineer.availability !== 'Available') {
                alert('This technical engineer is not available.');
                return;
            }
        }

        const currentTime = new Date().toISOString();

        // Update assignment history
        setAssignmentHistory((currentHistory) => {
            let updatedHistory = [...currentHistory];

            // End the previous engineer's assignment
            if (previousEngineer) {
                updatedHistory = updatedHistory.map((record) =>
                    record.ticketId === selectedTicket.id &&
                        record.engineer === previousEngineer &&
                        record.assignmentStatus === 'Current'
                        ? {
                            ...record,
                            unassignedAt: currentTime,
                            reassignedTo: newEngineer || null,
                            assignmentStatus: newEngineer
                                ? 'Reassigned'
                                : 'Unassigned'
                        }
                        : record
                );
            }

            // Create a new assignment record
            if (newEngineer) {
                updatedHistory.push({
                    id: `${selectedTicket.id}-${Date.now()}`,
                    ticketId: selectedTicket.id,
                    engineer: newEngineer,
                    assignedAt: currentTime,
                    unassignedAt: null,
                    reassignedTo: null,
                    assignmentStatus: 'Current'
                });
            }

            return updatedHistory;
        });

        // Automatically update ticket status
        const updatedStatus = newEngineer
            ? selectedTicket.status === 'Resolved'
                ? 'Resolved'
                : 'In Progress'
            : selectedTicket.status === 'Resolved'
                ? 'Resolved'
                : 'Open';

        // Update ticket assignment and status
        const updatedTickets = tickets.map((ticket) =>
            ticket.id === selectedTicket.id
                ? {
                    ...ticket,
                    engineer: newEngineer,
                    status: updatedStatus
                }
                : ticket
        );

        setTickets(updatedTickets);

        // Update selected ticket in the modal
        setSelectedTicket({
            ...selectedTicket,
            engineer: newEngineer,
            status: updatedStatus
        });

        // Display confirmation
        if (newEngineer) {
            alert('Technical Engineer assigned successfully!');
        } else {
            alert('Ticket unassigned successfully!');
        }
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
                        <h2>{totalTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon open">
                        <Clock size={25} />
                    </div>
                    <div>
                        <p>Open</p>
                        <h2>{openTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon progress">
                        <RefreshCw size={25} />
                    </div>
                    <div>
                        <p>In Progress</p>
                        <h2>{inProgressTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon resolved">
                        <CheckCircle size={25} />
                    </div>
                    <div>
                        <p>Resolved</p>
                        <h2>{resolvedTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon pending">
                        <AlertCircle size={25} />
                    </div>
                    <div>
                        <p>On Hold</p>
                        <h2>{onHoldTickets}</h2>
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
                    <option>On Hold</option>
                </select>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option>All Priorities</option>f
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
                                                        : ticket.status === 'On Hold'
                                                            ? 'status-on-hold'
                                                            : ''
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

                                {engineers
                                    .filter(
                                        (engineer) =>
                                            engineer.availability === 'Available' ||
                                            engineer.name === selectedTicket.engineer
                                    )
                                    .map((engineer) => (
                                        <option key={engineer.id} value={engineer.name}>
                                            {engineer.name}
                                        </option>
                                    ))}
                            </select>
                        </div>

                        <button
                            className="reassign-btn"
                            onClick={handleReassign}
                            disabled={selectedEngineer === (selectedTicket.engineer || '')}
                        >
                            {!selectedTicket.engineer
                                ? 'Assign Engineer'
                                : selectedEngineer === ''
                                    ? 'Unassign Ticket'
                                    : 'Reassign Ticket'}
                        </button>

                        <p><strong>Created On:</strong> {selectedTicket.createdOn}</p>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AllTickets;
