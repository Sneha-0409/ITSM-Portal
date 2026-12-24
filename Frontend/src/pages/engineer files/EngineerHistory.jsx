
import { useMemo, useState } from 'react';
import { Clock, Search, History, UserCheck } from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import './EngineerHistory.css';

const CURRENT_ENGINEER_NAME = 'Amit Verma';

function EngineerHistory() {
    const { assignmentHistory = [] } = useAdminData();
    const [search, setSearch] = useState('');
    const [actionFilter, setActionFilter] = useState('All');

    const myHistory = useMemo(() => {
        return assignmentHistory.filter((entry) => {
            const belongsToEngineer =
                entry.engineerName === CURRENT_ENGINEER_NAME ||
                entry.engineer === CURRENT_ENGINEER_NAME ||
                entry.previousEngineer === CURRENT_ENGINEER_NAME ||
                entry.newEngineer === CURRENT_ENGINEER_NAME;

            return belongsToEngineer;
        });
    }, [assignmentHistory]);

    const filteredHistory = myHistory.filter((entry) => {
        const ticketId = entry.ticketId || entry.ticketID || '';
        const subject = entry.ticketSubject || entry.subject || '';
        const action = entry.action || entry.status || '';

        const matchesSearch =
            ticketId.toLowerCase().includes(search.toLowerCase()) ||
            subject.toLowerCase().includes(search.toLowerCase());

        const matchesAction =
            actionFilter === 'All' ||
            action.toLowerCase() === actionFilter.toLowerCase();

        return matchesSearch && matchesAction;
    });

    const formatDate = (dateValue) => {
        if (!dateValue) return 'Historical date unavailable';

        const date = new Date(dateValue);
        if (Number.isNaN(date.getTime())) return dateValue;

        return date.toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getActionLabel = (entry) => {
        return entry.action || entry.status || 'Assignment updated';
    };

    return (
        <div className="engineer-page">
            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">ENGINEER WORKSPACE</p>
                    <h1>Ticket History</h1>
                    <p>Review the assignment activity associated with your account.</p>
                </div>
                <div className="engineer-heading-count">
                    <History size={18} />
                    <strong>{myHistory.length}</strong>
                    <span>Records</span>
                </div>
            </div>

            <div className="engineer-history-info">
                <Clock size={19} />
                <p>
                    This page displays assignment records available in the portal.
                    Older records may not contain an exact assignment timestamp.
                </p>
            </div>

            <div className="engineer-history-filters">
                <div className="engineer-search-box">
                    <Search size={17} />
                    <input
                        type="text"
                        placeholder="Search by ticket ID or subject..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <select
                    value={actionFilter}
                    onChange={(event) => setActionFilter(event.target.value)}
                >
                    <option value="All">All Activities</option>
                    <option value="Current">Current</option>
                    <option value="Reassigned">Reassigned</option>
                    <option value="Unassigned">Unassigned</option>
                </select>
            </div>

            <div className="engineer-history-panel">
                <div className="engineer-history-panel-heading">
                    <div>
                        <h2>Assignment Activity</h2>
                        <p>Ticket assignment records linked to you</p>
                    </div>
                    <span>{filteredHistory.length} record(s)</span>
                </div>

                {filteredHistory.length === 0 ? (
                    <div className="engineer-history-empty">
                        <UserCheck size={34} />
                        <h3>No history records found</h3>
                        <p>
                            Assignment activity associated with your account will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="engineer-history-table-wrap">
                        <table className="engineer-history-table">
                            <thead>
                                <tr>
                                    <th>Ticket ID</th>
                                    <th>Ticket Subject</th>
                                    <th>Activity</th>
                                    <th>Assignment Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredHistory.map((entry, index) => (
                                    <tr key={entry.id || `${entry.ticketId || 'ticket'}-${index}`}>
                                        <td className="engineer-history-ticket-id">
                                            {entry.ticketId || entry.ticketID || '—'}
                                        </td>
                                        <td>{entry.ticketSubject || entry.subject || '—'}</td>
                                        <td>
                                            <span className={`engineer-history-action ${getActionLabel(entry).toLowerCase()
                                                }`}>
                                                {getActionLabel(entry)}
                                            </span>
                                        </td>
                                        <td>{formatDate(entry.assignedAt || entry.date || entry.timestamp)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default EngineerHistory;
