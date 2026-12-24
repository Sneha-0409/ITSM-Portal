
import { useMemo, useState } from 'react';
import { Search, Eye, X, Filter, Ticket, CheckCircle } from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import './EngineerTickets.css';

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

const CURRENT_ENGINEER_NAME = 'Amit Verma';

function EngineerTickets() {
    const { tickets, resolveTicket } = useAdminData();
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [resolutionNote, setResolutionNote] = useState('');
    const [resolutionError, setResolutionError] = useState('');
    const [resolutionSuccess, setResolutionSuccess] = useState('');

    const myTickets = useMemo(() => {
        return tickets.filter(
            (ticket) => ticket.engineer === CURRENT_ENGINEER_NAME
        );
    }, [tickets]);

    const filteredTickets = myTickets.filter((ticket) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            (ticket.id || '').toLowerCase().includes(searchText) ||
            (ticket.subject || '').toLowerCase().includes(searchText) ||
            (ticket.category || '').toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === 'All' || ticket.status === statusFilter;

        const matchesPriority =
            priorityFilter === 'All' || ticket.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    const getPriorityClass = (priority) =>
        (priority || 'medium').toLowerCase();

    const getStatusClass = (status) =>
        (status || 'open').toLowerCase().replace(/\s+/g, '-');

    const handleResolveTicket = () => {
        if (!resolutionNote.trim()) {
            setResolutionError('Please enter a resolution note.');
            return;
        }

        const success = resolveTicket(
            selectedTicket.id,
            CURRENT_ENGINEER_NAME,
            resolutionNote
        );

        if (!success) {
            setResolutionError('Unable to resolve this ticket. Please check its current status and assignment.');
            return;
        }

        setResolutionSuccess('Ticket successfully marked as resolved.');

        setResolutionNote('');
        setResolutionError('');

        setSelectedTicket(null);
    };

    return (
        <div className="engineer-page">
            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">ENGINEER WORKSPACE</p>
                    <h1>My Assigned Tickets</h1>
                    <p>View and investigate the service tickets assigned to you.</p>
                </div>
                <div className="engineer-heading-count">
                    <Ticket size={18} />
                    <strong>{myTickets.length}</strong>
                    <span>Assigned</span>
                </div>
            </div>

            <div className="engineer-ticket-filters">
                <div className="engineer-search-box">
                    <Search size={17} />
                    <input
                        type="text"
                        placeholder="Search by ticket ID, subject or category..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div className="engineer-filter-control">
                    <Filter size={15} />
                    <select
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Awaiting Confirmation">Awaiting Confirmation</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Closed">Closed</option>
                    </select>
                </div>

                <div className="engineer-filter-control">
                    <select
                        value={priorityFilter}
                        onChange={(event) => setPriorityFilter(event.target.value)}
                    >
                        <option value="All">All Priorities</option>
                        <option value="Critical">Critical</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>

            <div className="engineer-ticket-results">
                <div className="engineer-results-header">
                    <h2>Assigned Ticket List</h2>
                    <span>{filteredTickets.length} result(s)</span>
                </div>

                {filteredTickets.length === 0 ? (
                    <div className="engineer-empty-state">
                        <Ticket size={34} />
                        <h3>No tickets found</h3>
                        <p>Try changing your search or filter criteria.</p>
                    </div>
                ) : (
                    <div className="engineer-table-wrapper">
                        <table className="engineer-table">
                            <thead>
                                <tr>
                                    <th>Ticket ID</th>
                                    <th>Subject</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Created On</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTickets.map((ticket) => (
                                    <tr key={ticket.id}>
                                        <td className="engineer-ticket-id">{ticket.id}</td>
                                        <td className="engineer-subject-cell">{ticket.subject}</td>
                                        <td>{ticket.category}</td>
                                        <td>
                                            <span className={`engineer-priority ${getPriorityClass(ticket.priority)}`}>
                                                {ticket.priority}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`engineer-status ${getStatusClass(ticket.status)}`}>
                                                {ticket.status}
                                            </span>
                                        </td>
                                        <td>{ticket.createdOn || ticket.createdAt || '—'}</td>
                                        <td>
                                            <button
                                                className="engineer-view-button"
                                                onClick={() => {
                                                    setSelectedTicket(ticket);
                                                    setResolutionNote('');
                                                    setResolutionError('');
                                                }}
                                            >
                                                <Eye size={15} /> View
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {selectedTicket && (
                <div
                    className="engineer-modal-overlay"
                    onClick={() => setSelectedTicket(null)}
                >
                    <div
                        className="engineer-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="engineer-modal-header">
                            <div>
                                <p>Ticket Details</p>
                                <h2>{selectedTicket.id}</h2>
                            </div>
                            <button
                                className="engineer-modal-close"
                                onClick={() => setSelectedTicket(null)}
                                aria-label="Close ticket details"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="engineer-modal-body">
                            <h3>{selectedTicket.subject}</h3>

                            <div className="engineer-detail-grid">
                                <div>
                                    <span>Category</span>
                                    <strong>{selectedTicket.category || '—'}</strong>
                                </div>
                                <div>
                                    <span>Priority</span>
                                    <strong>{selectedTicket.priority || '—'}</strong>
                                </div>
                                <div>
                                    <span>Status</span>
                                    <strong>{selectedTicket.status || '—'}</strong>
                                </div>
                                <div>
                                    <span>Assigned Engineer</span>
                                    <strong>{selectedTicket.engineer || '—'}</strong>
                                </div>
                                <div>
                                    <span>Created On</span>
                                    <strong>{selectedTicket.createdOn || selectedTicket.createdAt || '—'}</strong>
                                </div>
                                <div>
                                    <span>ASSIGNED ON</span>
                                    <strong>
                                        {selectedTicket.engineer
                                            ? formatAssignmentDate(selectedTicket.assignedAt)
                                            : 'Not assigned'}
                                    </strong>
                                </div>
                                <div>
                                    <span>Resolved On</span>
                                    <strong>{selectedTicket.resolvedAt
                                        ? formatAssignmentDate(selectedTicket.resolvedAt)
                                        : '—'}</strong>
                                </div>
                            </div>

                            <div className="engineer-detail-description">
                                <span>Description</span>
                                <p>
                                    {selectedTicket.description ||
                                        'No additional description is available for this ticket.'}
                                </p>
                            </div>
                            {selectedTicket.status === 'In Progress' && (
                                    <div className="engineer-resolution-section">
                                        <h3>Resolve Ticket</h3>

                                        <p>
                                            After completing the technical work, provide a short
                                            explanation of how the issue was resolved.
                                        </p>

                                        <textarea
                                            placeholder="Enter resolution details..."
                                            value={resolutionNote}
                                            onChange={(event) => {
                                                setResolutionNote(event.target.value);
                                                setResolutionError('');
                                            }}
                                            rows={4}
                                        />

                                        {resolutionError && (
                                            <p className="engineer-resolution-error">
                                                {resolutionError}
                                            </p>
                                        )}

                                        <button
                                            className="engineer-resolve-button"
                                            onClick={handleResolveTicket}
                                        >
                                            <CheckCircle size={16} />
                                            Mark as Resolved
                                        </button>
                                    </div>
                                )}
                        </div>

                        <div className="engineer-modal-footer">
                            <button
                                className="engineer-secondary-button"
                                onClick={() => setSelectedTicket(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default EngineerTickets;
