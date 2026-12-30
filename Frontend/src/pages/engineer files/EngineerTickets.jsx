
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
    Search, Eye, X, Filter, Ticket, CheckCircle
} from 'lucide-react';

import { useAdminData } from '../../context/AdminDataContext';
import './EngineerTickets.css';

// const CURRENT_ENGINEER_NAME = 'Amit Verma';

const formatAssignmentDate = (date, language) => {
    if (!date) return null;

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return null;
    }

    return parsedDate.toLocaleString(
        language?.startsWith('hi') ? 'hi-IN' : 'en-IN',
        {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }
    );
};

function EngineerTickets() {
    const { t, i18n } = useTranslation();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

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
            (ticket) => ticket.engineerId === currentUser?.id
        );
    }, [tickets, currentUser?.id]);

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

    const getPriorityLabel = (priority) => {
        const key = (priority || '').toLowerCase();

        return t(`engineer.tickets.priorities.${key}`, {
            defaultValue: priority
        });
    };

    const getStatusLabel = (status) => {
        const key = (status || '').toLowerCase().replace(/\s+/g, '');

        return t(`engineer.tickets.statuses.${key}`, {
            defaultValue: status
        });
    };

    const getCategoryLabel = (category) => {
        const key = (category || '').toLowerCase();

        return t(`engineer.tickets.categories.${key}`, {
            defaultValue: category
        });
    };

    const handleResolveTicket = async () => {
        if (!resolutionNote.trim()) {
            setResolutionError(
                t('engineer.tickets.resolutionNoteRequired')
            );
            return;
        }

        const success = await resolveTicket(
            selectedTicket.id,
            currentUser?.name,
            resolutionNote
        );

        if (!success) {
            setResolutionError(
                t('engineer.tickets.resolveError')
            );
            return;
        }

        setResolutionSuccess(
            t('engineer.tickets.resolveSuccess')
        );

        setResolutionNote('');
        setResolutionError('');
        setSelectedTicket(null);
    };

    const formatDate = (date) => {
        if (!date) return '—';

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString(
            i18n.language?.startsWith('hi') ? 'hi-IN' : 'en-IN',
            {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            }
        );
    };

    return (
        <div className="engineer-page">

            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">
                        {t('engineer.tickets.workspace')}
                    </p>

                    <h1>
                        {t('engineer.tickets.title')}
                    </h1>

                    <p>
                        {t('engineer.tickets.subtitle')}
                    </p>
                </div>

                <div className="engineer-heading-count">
                    <Ticket size={18} />
                    <strong>{myTickets.length}</strong>
                    <span>{t('engineer.tickets.assigned')}</span>
                </div>
            </div>

            {resolutionSuccess && (
                <div className="engineer-resolution-success">
                    {resolutionSuccess}
                    <button
                        onClick={() => setResolutionSuccess('')}
                        aria-label={t('engineer.tickets.dismiss')}
                    >
                        <X size={15} />
                    </button>
                </div>
            )}

            <div className="engineer-ticket-filters">

                <div className="engineer-search-box">
                    <Search size={17} />

                    <input
                        type="text"
                        placeholder={t('engineer.tickets.searchPlaceholder')}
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
                        <option value="All">
                            {t('engineer.tickets.allStatuses')}
                        </option>
                        <option value="Open">
                            {t('engineer.tickets.statuses.open')}
                        </option>
                        <option value="In Progress">
                            {t('engineer.tickets.statuses.inprogress')}
                        </option>
                        <option value="Awaiting Confirmation">
                            {t('engineer.tickets.statuses.awaitingconfirmation')}
                        </option>
                        <option value="Resolved">
                            {t('engineer.tickets.statuses.resolved')}
                        </option>
                        <option value="Closed">
                            {t('engineer.tickets.statuses.closed')}
                        </option>
                    </select>
                </div>

                <div className="engineer-filter-control">
                    <select
                        value={priorityFilter}
                        onChange={(event) => setPriorityFilter(event.target.value)}
                    >
                        <option value="All">
                            {t('engineer.tickets.allPriorities')}
                        </option>
                        <option value="Critical">
                            {t('engineer.tickets.priorities.critical')}
                        </option>
                        <option value="High">
                            {t('engineer.tickets.priorities.high')}
                        </option>
                        <option value="Medium">
                            {t('engineer.tickets.priorities.medium')}
                        </option>
                        <option value="Low">
                            {t('engineer.tickets.priorities.low')}
                        </option>
                    </select>
                </div>

            </div>

            <div className="engineer-ticket-results">

                <div className="engineer-results-header">
                    <h2>{t('engineer.tickets.assignedTicketList')}</h2>

                    <span>
                        {t('engineer.tickets.resultCount', {
                            count: filteredTickets.length
                        })}
                    </span>
                </div>

                {filteredTickets.length === 0 ? (
                    <div className="engineer-empty-state">
                        <Ticket size={34} />

                        <h3>{t('engineer.tickets.noTicketsFound')}</h3>

                        <p>
                            {t('engineer.tickets.noTicketsDescription')}
                        </p>
                    </div>
                ) : (
                    <div className="engineer-table-wrapper">
                        <table className="engineer-table">
                            <thead>
                                <tr>
                                    <th>{t('engineer.tickets.ticketId')}</th>
                                    <th>{t('engineer.tickets.subject')}</th>
                                    <th>{t('engineer.tickets.category')}</th>
                                    <th>{t('engineer.tickets.priority')}</th>
                                    <th>{t('engineer.tickets.status')}</th>
                                    <th>{t('engineer.tickets.createdOn')}</th>
                                    <th>{t('engineer.tickets.action')}</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredTickets.map((ticket) => (
                                    <tr key={ticket.id}>
                                        <td className="engineer-ticket-id">
                                            {ticket.ticketNumber || ticket.id}
                                        </td>

                                        <td className="engineer-subject-cell">
                                            {ticket.subject}
                                        </td>

                                        <td>
                                            {getCategoryLabel(ticket.category)}
                                        </td>

                                        <td>
                                            <span
                                                className={`engineer-priority ${getPriorityClass(ticket.priority)}`}
                                            >
                                                {getPriorityLabel(ticket.priority)}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className={`engineer-status ${getStatusClass(ticket.status)}`}
                                            >
                                                {getStatusLabel(ticket.status)}
                                            </span>
                                        </td>

                                        <td>
                                            {formatDate(
                                                ticket.createdOn || ticket.createdAt
                                            )}
                                        </td>

                                        <td>
                                            <button
                                                className="engineer-view-button"
                                                onClick={() => {
                                                    setSelectedTicket(ticket);
                                                    setResolutionNote('');
                                                    setResolutionError('');
                                                }}
                                            >
                                                <Eye size={15} />
                                                {t('engineer.tickets.view')}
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
                                <p>{t('engineer.tickets.ticketDetails')}</p>
                                <h2>{selectedTicket.ticketNumber || selectedTicket.id}</h2>
                            </div>

                            <button
                                className="engineer-modal-close"
                                onClick={() => setSelectedTicket(null)}
                                aria-label={t('engineer.tickets.closeTicketDetails')}
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="engineer-modal-body">

                            <h3>{selectedTicket.subject}</h3>

                            <div className="engineer-detail-grid">

                                <div>
                                    <span>{t('engineer.tickets.category')}</span>
                                    <strong>
                                        {getCategoryLabel(selectedTicket.category) || '—'}
                                    </strong>
                                </div>

                                <div>
                                    <span>{t('engineer.tickets.priority')}</span>
                                    <strong>
                                        {getPriorityLabel(selectedTicket.priority) || '—'}
                                    </strong>
                                </div>

                                <div>
                                    <span>{t('engineer.tickets.status')}</span>
                                    <strong>
                                        {getStatusLabel(selectedTicket.status) || '—'}
                                    </strong>
                                </div>

                                <div>
                                    <span>{t('engineer.tickets.assignedEngineer')}</span>
                                    <strong>{selectedTicket.engineer || '—'}</strong>
                                </div>

                                <div>
                                    <span>{t('engineer.tickets.createdOn')}</span>
                                    <strong>
                                        {formatDate(
                                            selectedTicket.createdOn || selectedTicket.createdAt
                                        )}
                                    </strong>
                                </div>

                                <div>
                                    <span>{t('engineer.tickets.assignedOn')}</span>
                                    <strong>
                                        {selectedTicket.engineer
                                            ? formatAssignmentDate(
                                                selectedTicket.assignedAt,
                                                i18n.language
                                            ) || t('engineer.tickets.historicalDateUnavailable')
                                            : t('engineer.tickets.notAssigned')}
                                    </strong>
                                </div>

                                <div>
                                    <span>{t('engineer.tickets.resolvedOn')}</span>
                                    <strong>
                                        {selectedTicket.resolvedAt
                                            ? formatAssignmentDate(
                                                selectedTicket.resolvedAt,
                                                i18n.language
                                            )
                                            : '—'}
                                    </strong>
                                </div>

                            </div>

                            <div className="engineer-detail-description">
                                <span>{t('engineer.tickets.description')}</span>

                                <p>
                                    {selectedTicket.description ||
                                        t('engineer.tickets.noDescription')}
                                </p>
                            </div>

                            {selectedTicket.internalRemarks?.length > 0 && (
                                <div className="engineer-detail-description">
                                    <span>{t('engineer.tickets.internalRemarksTitle')}</span>

                                    {selectedTicket.internalRemarks.map((remark, index) => (
                                        <div key={index}>
                                            <p>{remark.description}</p>

                                            <small>
                                                {remark.author} •{' '}
                                                {formatAssignmentDate(
                                                    remark.timestamp,
                                                    i18n.language
                                                )}
                                            </small>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {selectedTicket.status === 'In Progress' && (
                                <div className="engineer-resolution-section">

                                    <h3>
                                        {t('engineer.tickets.resolveTicket')}
                                    </h3>

                                    <p>
                                        {t('engineer.tickets.resolutionInstructions')}
                                    </p>

                                    <textarea
                                        placeholder={t('engineer.tickets.resolutionPlaceholder')}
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
                                        {t('engineer.tickets.markAsResolved')}
                                    </button>

                                </div>
                            )}

                        </div>

                        <div className="engineer-modal-footer">
                            <button
                                className="engineer-secondary-button"
                                onClick={() => setSelectedTicket(null)}
                            >
                                {t('engineer.tickets.close')}
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default EngineerTickets;
