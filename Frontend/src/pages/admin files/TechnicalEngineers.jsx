import { useState } from 'react';
import {
    Users,
    UserCheck,
    Ticket,
    Clock,
    Search
} from 'lucide-react';

import { useAdminData } from '../../context/AdminDataContext.jsx';

import './TechnicalEngineers.css';

function TechnicalEngineers() {
    const {
        engineers,
        setEngineers,
        tickets,
        assignmentHistory
    } = useAdminData();

    const [searchTerm, setSearchTerm] = useState('');
    const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');
    const [specializationFilter, setSpecializationFilter] = useState('All Specializations');
    const [selectedEngineer, setSelectedEngineer] = useState(null);

    const getAssignedTicketCount = (engineerName) => {
        return tickets.filter(
            (ticket) => ticket.engineer === engineerName
        ).length;
    };

    const slaDurations = {
        Critical: 4,
        High: 8,
        Medium: 24,
        Low: 48
    };

    const getTicketSlaStatus = (ticket) => {
        if (!ticket.createdAt || !slaDurations[ticket.priority]) {
            return 'Not Calculated';
        }

        const deadline = new Date(ticket.createdAt);

        deadline.setHours(
            deadline.getHours() + slaDurations[ticket.priority]
        );

        // Resolved and Closed tickets use their resolution timestamp
        if (ticket.status === 'Resolved' || ticket.status === 'Closed') {
            if (!ticket.resolvedAt) {
                return 'Not Calculated';
            }

            return new Date(ticket.resolvedAt) <= deadline
                ? 'Met'
                : 'Breached';
        }

        return new Date() > deadline ? 'Breached' : 'Active';
    };

    const handleAvailabilityChange = () => {
        const newAvailability =
            selectedEngineer.availability === 'Available'
                ? 'On Leave'
                : 'Available';

        const updatedEngineer = {
            ...selectedEngineer,
            availability: newAvailability
        };

        setEngineers((prevEngineers) =>
            prevEngineers.map((engineer) =>
                engineer.id === selectedEngineer.id
                    ? updatedEngineer
                    : engineer
            )
        );

        setSelectedEngineer(updatedEngineer);
    };

    const filteredEngineers = engineers.filter((engineer) => {
        const matchesSearch =
            engineer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            engineer.eid.toLowerCase().includes(searchTerm.toLowerCase()) ||
            engineer.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesAvailability =
            availabilityFilter === 'All Availability' ||
            engineer.availability === availabilityFilter;

        const matchesSpecialization =
            specializationFilter === 'All Specializations' ||
            engineer.specialization === specializationFilter;

        return matchesSearch && matchesAvailability && matchesSpecialization;
    });

    return (
        <div className="admin-engineers-page">

            <div className="engineers-heading">
                <h1>Technical Engineers</h1>
                <p>
                    Manage technical engineers and monitor their ticket assignments.
                </p>
            </div>

            <div className="engineers-stats">

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon green">
                        <Users />
                    </div>
                    <div>
                        <p>Total Engineers</p>
                        <h2>{engineers.length}</h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon blue">
                        <UserCheck />
                    </div>
                    <div>
                        <p>Available Engineers</p>
                        <h2>
                            {engineers.filter(
                                (engineer) => engineer.availability === 'Available'
                            ).length}
                        </h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon orange">
                        <Ticket />
                    </div>
                    <div>
                        <p>Assigned Tickets</p>
                        <h2>
                            {tickets.filter((ticket) => ticket.engineer).length}
                        </h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon purple">
                        <Clock />
                    </div>
                    <div>
                        <p>Engineers On Leave</p>
                        <h2>
                            {engineers.filter(
                                (engineer) => engineer.availability === 'On Leave'
                            ).length}
                        </h2>
                    </div>
                </div>

            </div>

            <div className="engineers-filters">

                <div className="engineer-search-box">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search by Name, Employee ID or Email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <select
                    value={availabilityFilter}
                    onChange={(e) => setAvailabilityFilter(e.target.value)}
                >
                    <option value="All Availability">All Availability</option>
                    <option value="Available">Available</option>
                    <option value="On Leave">On Leave</option>
                </select>

                <select
                    value={specializationFilter}
                    onChange={(e) => setSpecializationFilter(e.target.value)}
                >
                    <option value="All Specializations">All Specializations</option>
                    <option value="Hardware">Hardware</option>
                    <option value="Software">Software</option>
                    <option value="Others">Others</option>
                </select>

            </div>

            <div className="engineers-table-card">

                <div className="engineers-table-header">
                    <h2>All Technical Engineers</h2>
                    <span>Showing {filteredEngineers.length} engineers</span>
                </div>

                <div className="engineers-table-wrapper">
                    <table className="engineers-table">

                        <thead>
                            <tr>
                                <th>Ticket ID</th>
                                <th>Subject</th>
                                <th>Priority</th>
                                <th>Assignment Date</th>
                                <th>Assignment Status</th>
                                <th>Reassigned To</th>
                                <th>SLA Status</th>
                                <th>Ticket Status</th>
                                <th>Closed On</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEngineers.length > 0 ? (
                                filteredEngineers.map((engineer) => (
                                    <tr key={engineer.id}>

                                        <td>{engineer.id}</td>

                                        <td className="engineer-name-cell">
                                            {engineer.name}
                                        </td>

                                        <td>{engineer.eid}</td>

                                        <td>{engineer.department}</td>

                                        <td>{engineer.specialization}</td>

                                        <td>{getAssignedTicketCount(engineer.name)}</td>

                                        <td>
                                            <span
                                                className={`availability-badge ${engineer.availability === 'Available'
                                                    ? 'available'
                                                    : 'on-leave'
                                                    }`}
                                            >
                                                {engineer.availability}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-engineer-btn"
                                                onClick={() => setSelectedEngineer(engineer)}
                                            >
                                                View
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="no-engineers">
                                        No technical engineers found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>

            {selectedEngineer && (
                <div className="engineer-modal-overlay">

                    <div className="engineer-modal">

                        <div className="engineer-modal-header">
                            <div>
                                <h2>Engineer Details</h2>
                                <p>View technical engineer information and workload.</p>
                            </div>

                            <button
                                className="close-engineer-modal"
                                onClick={() => setSelectedEngineer(null)}
                            >
                                ×
                            </button>
                        </div>

                        <div className="engineer-modal-details">

                            <div>
                                <span>Full Name</span>
                                <strong>{selectedEngineer.name}</strong>
                            </div>

                            <div>
                                <span>Engineer ID</span>
                                <strong>{selectedEngineer.id}</strong>
                            </div>

                            <div>
                                <span>Employee ID</span>
                                <strong>{selectedEngineer.eid}</strong>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedEngineer.email}</strong>
                            </div>

                            <div>
                                <span>Department</span>
                                <strong>{selectedEngineer.department}</strong>
                            </div>

                            <div>
                                <span>Specialization</span>
                                <strong>{selectedEngineer.specialization}</strong>
                            </div>

                            <div>
                                <span>Assigned Tickets</span>
                                <strong>{getAssignedTicketCount(selectedEngineer.name)}</strong>
                            </div>

                            <div>
                                <span>Availability</span>
                                <strong>{selectedEngineer.availability}</strong>
                            </div>

                            <div className="engineer-availability-control">
                                <button
                                    className={
                                        selectedEngineer.availability === 'Available'
                                            ? 'mark-leave-btn'
                                            : 'mark-available-btn'
                                    }
                                    onClick={handleAvailabilityChange}
                                >
                                    {selectedEngineer.availability === 'Available'
                                        ? 'Mark as On Leave'
                                        : 'Mark as Available'}
                                </button>
                            </div>

                        </div>

                        <div className="engineer-ticket-history">

                            <div className="engineer-history-header">
                                <h3>Ticket Assignment History</h3>

                                <span>
                                    {assignmentHistory.filter(
                                        (record) => record.engineer === selectedEngineer.name
                                    ).length} Assignments
                                </span>
                            </div>

                            <div className="engineer-history-table-wrapper">
                                <table className="engineer-history-table">

                                    <thead>
                                        <tr>
                                            <th>Ticket ID</th>
                                            <th>Subject</th>
                                            <th>Priority</th>
                                            <th>Assignment Date</th>
                                            <th>Assignment Status</th>
                                            <th>Reassigned To</th>
                                            <th>Ticket Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {assignmentHistory
                                            .filter(
                                                (record) =>
                                                    record.engineer === selectedEngineer.name
                                            )
                                            .map((record) => {

                                                const ticket = tickets.find(
                                                    (ticket) => ticket.id === record.ticketId
                                                );

                                                if (!ticket) return null;

                                                return (
                                                    <tr key={record.id}>

                                                        <td>{ticket.id}</td>

                                                        <td>{ticket.subject}</td>

                                                        <td>{ticket.priority}</td>

                                                        <td>
                                                            {record.assignedAt
                                                                ? new Date(record.assignedAt).toLocaleString()
                                                                : 'Historical date unavailable'}
                                                        </td>

                                                        <td>{record.assignmentStatus}</td>

                                                        <td>{record.reassignedTo || '-'}</td>

                                                        <td>{getTicketSlaStatus(ticket)}</td>

                                                        <td>{ticket.status}</td>

                                                        <td>
                                                            {ticket.closedAt
                                                                ? new Date(ticket.closedAt).toLocaleString()
                                                                : '-'}
                                                        </td>

                                                    </tr>
                                                );
                                            })}

                                        {assignmentHistory.filter(
                                            (record) =>
                                                record.engineer === selectedEngineer.name
                                        ).length === 0 && (
                                                <tr>
                                                    <td colSpan="9" className="no-engineer-tickets">
                                                        No assignment history available.
                                                    </td>
                                                </tr>
                                            )}

                                    </tbody>
                                </table>
                            </div>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default TechnicalEngineers;