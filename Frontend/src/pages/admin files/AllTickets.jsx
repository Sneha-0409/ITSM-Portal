
import './AllTickets.css';

import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdminData } from '../../context/AdminDataContext.jsx';
import { useTranslation } from 'react-i18next';
import { formatISTDateTime } from '../../utils/dateUtils';

import {
    Ticket,
    Clock,
    RefreshCw,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

function AllTickets() {
    const location = useLocation();
    const { t, i18n } = useTranslation();

    const {
        engineers,
        tickets,
        assignTicket,
        unassignTicket,
        addInternalRemark,
        editInternalRemark,
        deleteInternalRemark
    } = useAdminData();

    const totalTickets = tickets.length;

    const openTickets = tickets.filter(
        (ticket) => ticket.status === 'Open'
    ).length;

    const inProgressTickets = tickets.filter(
        (ticket) => ticket.status === 'In Progress'
    ).length;

    const awaitingConfirmationTickets = tickets.filter(
        (ticket) =>
            ticket.status === 'Awaiting Confirmation' ||
            ticket.status === 'Resolved'
    ).length;

    const reopenedTickets = tickets.filter(
        (ticket) => ticket.status === 'Reopened'
    ).length;

    const closedTickets = tickets.filter(
        (ticket) => ticket.status === 'Closed'
    ).length;

    const cancelledTickets = tickets.filter(
        (ticket) =>
            ticket.status === 'Cancelled' ||
            ticket.status === 'CANCELLED'
    ).length;

    const [searchTerm, setSearchTerm] = useState('');

    const [statusFilter, setStatusFilter] = useState(
        location.state?.statusFilter || 'All Status'
    );

    const [priorityFilter, setPriorityFilter] = useState('All Priorities');
    const [categoryFilter, setCategoryFilter] = useState('All Categories');
    const [dateFilter, setDateFilter] = useState('All Time');
    const [currentPage, setCurrentPage] = useState(1);
    const ticketsPerPage = 10;
    const [selectedTicket, setSelectedTicket] = useState(null);
    useEffect(() => {
        if (!selectedTicket) return;

        const updatedTicket = tickets.find(
            (ticket) => ticket.id === selectedTicket.id
        );

        if (updatedTicket) {
            setSelectedTicket(updatedTicket);
        }
    }, [tickets]);
    const [selectedEngineer, setSelectedEngineer] = useState('');

    const [internalRemark, setInternalRemark] = useState('');
    const [remarkError, setRemarkError] = useState('');
    const [editingRemarkTimestamp, setEditingRemarkTimestamp] = useState(null);
    const [editedRemarkText, setEditedRemarkText] = useState('');

    const formatAssignmentDate = (date) => {
        if (!date) {
            return t('admin.allTicketsPage.historicalDateUnavailable');
        }

        const formattedDate = formatISTDateTime(date);

        return formattedDate === 'N/A'
            ? t('admin.allTicketsPage.dateUnavailable')
            : formattedDate;
    };

    const getStatusLabel = (status) => {
        const statusKeys = {
            'Open': 'common.open',
            'In Progress': 'common.inProgress',
            'Awaiting Confirmation': 'common.awaitingConfirmation',
            'AWAITING_CONFIRMATION': 'common.awaitingConfirmation',
            'Resolved': 'common.awaitingConfirmation',
            'RESOLVED': 'common.awaitingConfirmation',
            'Reopened': 'admin.allTicketsPage.reopened',
            'Closed': 'common.closed',
            'Cancelled': 'common.cancelled',
            'CANCELLED': 'common.cancelled'
        };

        return t(statusKeys[status] || status, {
            defaultValue: status
        });
    };

    const getPriorityLabel = (priority) => {
        const priorityKeys = {
            'Low': 'common.low',
            'Medium': 'common.medium',
            'High': 'common.high',
            'Critical': 'common.critical'
        };

        return t(priorityKeys[priority] || priority, {
            defaultValue: priority
        });
    };

    const getCategoryLabel = (category) => {
        const categoryKeys = {
            'Hardware': 'common.hardware',
            'Software': 'common.software',
            'Others': 'common.others'
        };

        return t(categoryKeys[category] || category, {
            defaultValue: category
        });
    };

    const filteredTickets = tickets.filter((ticket) => {
        const matchesSearch =
            ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.subject.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === 'All Status' ||
            ticket.status === statusFilter ||
            (
                statusFilter === 'Cancelled' &&
                ticket.status === 'CANCELLED'
            ) ||
            (
                statusFilter === 'Awaiting Confirmation' &&
                (
                    ticket.status === 'Resolved' ||
                    ticket.status === 'RESOLVED' ||
                    ticket.status === 'AWAITING_CONFIRMATION'
                )
            );
        const matchesPriority =
            priorityFilter === 'All Priorities' ||
            ticket.priority === priorityFilter;

        const matchesCategory =
            categoryFilter === 'All Categories' ||
            ticket.category === categoryFilter;

        const matchesDate = (() => {
            if (dateFilter === 'All Time') return true;
            if (!ticket.createdAt) return false;

            const createdDate = new Date(ticket.createdAt);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (Number.isNaN(createdDate.getTime())) return false;

            if (dateFilter === 'Today') {
                const tomorrow = new Date(today);
                tomorrow.setDate(today.getDate() + 1);

                return createdDate >= today && createdDate < tomorrow;
            }

            const days = {
                'Last 7 Days': 7,
                'Last 14 Days': 14,
                'Last 30 Days': 30,
                'Last 90 Days': 90
            };

            const startDate = new Date(today);
            startDate.setDate(today.getDate() - (days[dateFilter] - 1));

            const tomorrow = new Date(today);
            tomorrow.setDate(today.getDate() + 1);

            return createdDate >= startDate && createdDate < tomorrow;
        })();

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority &&
            matchesCategory &&
            matchesDate
        );
    });

    // Sort tickets by creation date: newest first
    const sortedTickets = [...filteredTickets].sort((a, b) => {
        const dateA = new Date(a.createdAt || a.createdOn).getTime();
        const dateB = new Date(b.createdAt || b.createdOn).getTime();

        return dateB - dateA;
    });

    const totalPages = Math.ceil(sortedTickets.length / ticketsPerPage);

    // Display 10 newest tickets on each page
    const currentTickets = sortedTickets.slice(
        (currentPage - 1) * ticketsPerPage,
        currentPage * ticketsPerPage
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter, priorityFilter, categoryFilter, dateFilter]);

    const handleReassign = async () => {
        if (!selectedTicket) return;

        if (selectedTicket.status === 'Cancelled') return;

        if (!selectedEngineer) {
            alert(t('admin.allTicketsPage.assignmentError'));
            return;
        }

        if (selectedEngineer === selectedTicket.engineerId) return;

        const success = await assignTicket(
            selectedTicket.id,
            selectedEngineer
        );

        if (!success) {
            alert(t('admin.allTicketsPage.assignmentError'));
            return;
        }

        setSelectedTicket(null);
        setSelectedEngineer('');

        alert(t('admin.allTicketsPage.assignmentSuccess'));
    };

    const handleAddInternalRemark = () => {
        if (!internalRemark.trim()) {
            setRemarkError(t('admin.allTicketsPage.remarkRequired'));
            return;
        }

        let currentUser;

        try {
            currentUser = JSON.parse(
                localStorage.getItem('currentUser') || 'null'
            );
        } catch (error) {
            currentUser = null;
        }

        if (!currentUser?.name || currentUser.role !== 'Admin') {
            setRemarkError(t('admin.allTicketsPage.adminIdentityError'));
            return;
        }

        const success = addInternalRemark(
            selectedTicket.id,
            currentUser.name,
            internalRemark
        );

        if (!success) {
            setRemarkError(t('admin.allTicketsPage.remarkSaveError'));
            return;
        }

        setInternalRemark('');
        setRemarkError('');
    };

    // Start editing an existing remark.
    const handleEditRemark = (remark) => {
        setEditingRemarkTimestamp(remark.timestamp);
        setEditedRemarkText(remark.description);
    };


    // Save the edited remark.
    const handleSaveEditedRemark = () => {
        if (!editedRemarkText.trim()) return;

        const success = editInternalRemark(
            selectedTicket.id,
            editingRemarkTimestamp,
            editedRemarkText
        );

        if (success) {
            setEditingRemarkTimestamp(null);
            setEditedRemarkText('');
        }
    };


    // Cancel editing.
    const handleCancelEditRemark = () => {
        setEditingRemarkTimestamp(null);
        setEditedRemarkText('');
    };


    // Delete a remark after confirmation.
    const handleDeleteRemark = (remarkTimestamp) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this remark?'
        );

        if (!confirmed) return;

        deleteInternalRemark(
            selectedTicket.id,
            remarkTimestamp
        );
    };

    return (
        <div className="admin-all-tickets-page">

            <h1>{t('admin.allTicketsPage.title')}</h1>
            <p>{t('admin.allTicketsPage.subtitle')}</p>

            <div className="all-tickets-stats">

                {/* Total Tickets */}
                <div
                    className={`all-tickets-stat-card ${statusFilter === 'All Status' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('All Status')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            setStatusFilter('All Status');
                        }
                    }}
                >
                    <div className="all-tickets-stat-icon total">
                        <Ticket size={25} />
                    </div>
                    <div>
                        <p>{t('admin.allTicketsPage.totalTickets')}</p>
                        <h2>{totalTickets}</h2>
                    </div>
                </div>

                {/* Open */}
                <div
                    className={`all-tickets-stat-card ${statusFilter === 'Open' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('Open')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            setStatusFilter('Open');
                        }
                    }}
                >
                    <div className="all-tickets-stat-icon open">
                        <Clock size={25} />
                    </div>
                    <div>
                        <p>{t('common.open')}</p>
                        <h2>{openTickets}</h2>
                    </div>
                </div>

                {/* In Progress */}
                <div
                    className={`all-tickets-stat-card ${statusFilter === 'In Progress' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('In Progress')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            setStatusFilter('In Progress');
                        }
                    }}
                >
                    <div className="all-tickets-stat-icon progress">
                        <RefreshCw size={25} />
                    </div>
                    <div>
                        <p>{t('common.inProgress')}</p>
                        <h2>{inProgressTickets}</h2>
                    </div>
                </div>

                {/* Awaiting Confirmation */}
                <div
                    className={`all-tickets-stat-card ${statusFilter === 'Awaiting Confirmation' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('Awaiting Confirmation')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            setStatusFilter('Awaiting Confirmation');
                        }
                    }}
                >
                    <div className="all-tickets-stat-icon awaiting">
                        <Clock size={25} />
                    </div>
                    <div>
                        <p>{t('common.awaitingConfirmation')}</p>
                        <h2>{awaitingConfirmationTickets}</h2>
                    </div>
                </div>

                {/* Reopened */}
                <div
                    className={`all-tickets-stat-card ${statusFilter === 'Reopened' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('Reopened')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            setStatusFilter('Reopened');
                        }
                    }}
                >
                    <div className="all-tickets-stat-icon reopened">
                        <RefreshCw size={25} />
                    </div>
                    <div>
                        <p>{t('admin.allTicketsPage.reopened')}</p>
                        <h2>{reopenedTickets}</h2>
                    </div>
                </div>

                {/* Closed */}
                <div
                    className={`all-tickets-stat-card ${statusFilter === 'Closed' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('Closed')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            setStatusFilter('Closed');
                        }
                    }}
                >
                    <div className="all-tickets-stat-icon closed">
                        <CheckCircle size={25} />
                    </div>
                    <div>
                        <p>{t('common.closed')}</p>
                        <h2>{closedTickets}</h2>
                    </div>
                </div>

                {/* Cancelled */}
                <div
                    className={`all-tickets-stat-card ${statusFilter === 'Cancelled' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('Cancelled')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            setStatusFilter('Cancelled');
                        }
                    }}
                >
                    <div className="all-tickets-stat-icon cancelled">
                        <AlertCircle size={25} />
                    </div>
                    <div>
                        <p>Cancelled</p>
                        <h2>{cancelledTickets}</h2>
                    </div>
                </div>

            </div>

            <div className="all-tickets-filters">

                <div className="ticket-search">
                    <input
                        type="text"
                        placeholder={t('admin.allTicketsPage.searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option value="All Priorities">
                        {t('admin.allTicketsPage.allPriorities')}
                    </option>
                    <option value="Low">{getPriorityLabel('Low')}</option>
                    <option value="Medium">{getPriorityLabel('Medium')}</option>
                    <option value="Critical">{getPriorityLabel('Critical')}</option>
                </select>

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                >
                    <option value="All Categories">
                        {t('admin.allTicketsPage.allCategories')}
                    </option>
                    <option value="Hardware">{getCategoryLabel('Hardware')}</option>
                    <option value="Software">{getCategoryLabel('Software')}</option>
                    <option value="Others">{getCategoryLabel('Others')}</option>
                </select>

                <select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                >
                    <option value="All Time">All Time</option>
                    <option value="Last 7 Days">Last 7 Days</option>
                    <option value="Last 14 Days">Last 14 Days</option>
                    <option value="Last 30 Days">Last 30 Days</option>
                    <option value="Last 90 Days">Last 90 Days</option>
                </select>

            </div>

            <div className="admin-all-tickets-table-card">

                <div className="all-tickets-table-header">
                    <h2>{t('admin.allTicketsPage.title')}</h2>

                    <span>
                        {t('admin.allTicketsPage.showingTickets', {
                            count: filteredTickets.length
                        })}
                    </span>
                </div>

                <div className="all-tickets-table-container">
                    <table className="all-tickets-table">

                        <thead>
                            <tr>
                                <th>{t('admin.allTicketsPage.ticketId')}</th>
                                <th>{t('admin.allTicketsPage.subject')}</th>
                                <th>{t('common.category')}</th>
                                <th>{t('common.priority')}</th>
                                <th>{t('common.status')}</th>
                                <th>{t('admin.allTicketsPage.assignedEngineer')}</th>
                                <th>{t('admin.allTicketsPage.createdOn')}</th>
                                <th>{t('admin.allTicketsPage.assignedOn')}</th>
                                <th>{t('common.actions')}</th>
                            </tr>
                        </thead>

                        <tbody>
                            {currentTickets.map((ticket) => (
                                <tr key={ticket.id}>
                                    <td>{ticket.ticketNumber || ticket.id}</td>
                                    <td>{ticket.subject}</td>
                                    <td>{getCategoryLabel(ticket.category)}</td>

                                    <td>
                                        <span>
                                            {getPriorityLabel(ticket.priority)}
                                        </span>
                                    </td>

                                    <td>
                                        <span>
                                            {getStatusLabel(ticket.status)}
                                        </span>
                                    </td>

                                    <td>
                                        {ticket.status === 'Cancelled' ||
                                            ticket.status === 'CANCELLED'
                                            ? '-'
                                            : ticket.engineer || t('admin.allTicketsPage.unassigned')}
                                    </td>

                                    <td>{formatAssignmentDate(ticket.createdAt)}</td>
                                    <td>
                                        {ticket.status === 'Cancelled' ||
                                            ticket.status === 'CANCELLED'
                                            ? '-'
                                            : formatAssignmentDate(ticket.assignedAt)}
                                    </td>

                                    <td>
                                        <button
                                            className="ticket-view-btn"
                                            onClick={() => {
                                                setSelectedTicket(ticket);
                                                setSelectedEngineer(ticket.engineerId || '');
                                                setInternalRemark('');
                                                setRemarkError('');
                                            }}
                                        >
                                            {t('common.view')}
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredTickets.length === 0 && (
                                <tr>
                                    <td colSpan="9" className="no-tickets">
                                        {t('admin.allTicketsPage.noTicketsFound')}
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                    {totalPages > 1 && (
                        <div className="tickets-pagination">
                            <button
                                onClick={() => setCurrentPage((page) => page - 1)}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>

                            {Array.from({ length: totalPages }, (_, index) => (
                                <button
                                    key={index + 1}
                                    className={currentPage === index + 1 ? 'active' : ''}
                                    onClick={() => setCurrentPage(index + 1)}
                                >
                                    {index + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => setCurrentPage((page) => page + 1)}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    )}

                </div>

            </div>

            {selectedTicket && (
                <div className="ticket-details-overlay">

                    <div className="ticket-details-panel">

                        <div className="ticket-details-header">
                            <h2>{t('admin.allTicketsPage.ticketDetails')}</h2>

                            <button
                                className="close-details-btn"
                                onClick={() => {
                                    setSelectedTicket(null);
                                    setInternalRemark('');
                                    setRemarkError('');
                                }}
                            >
                                ×
                            </button>
                        </div>

                        <p>
                            <strong>{t('admin.allTicketsPage.ticketId')}:</strong>{' '}
                            {selectedTicket.ticketNumber || selectedTicket.id}
                        </p>

                        <p>
                            <strong>Raised By:</strong>{' '}
                            {selectedTicket.createdBy?.name || '-'}
                        </p>

                        <p>
                            <strong>Employee ID:</strong>{' '}
                            {selectedTicket.createdBy?.employeeId || '-'}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.subject')}:</strong>{' '}
                            {selectedTicket.subject}
                        </p>

                        <p>
                            <strong>{t('common.category')}:</strong>{' '}
                            {getCategoryLabel(selectedTicket.category)}
                        </p>

                        <p>
                            <strong>{t('common.priority')}:</strong>{' '}
                            {getPriorityLabel(selectedTicket.priority)}
                        </p>

                        <p>
                            <strong>{t('common.status')}:</strong>{' '}
                            {getStatusLabel(selectedTicket.status)}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.assignedEngineer')}:</strong>{' '}
                            {selectedTicket.status === 'Cancelled' ||
                                selectedTicket.status === 'CANCELLED'
                                ? '-'
                                : selectedTicket.engineer || t('admin.allTicketsPage.unassigned')}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.assignedOn')}:</strong>{' '}
                            {selectedTicket.status === 'Cancelled' ||
                                selectedTicket.status === 'CANCELLED'
                                ? '-'
                                : selectedTicket.engineer
                                    ? formatAssignmentDate(selectedTicket.assignedAt)
                                    : t('admin.allTicketsPage.notAssigned')}
                        </p>

                        {selectedTicket.status !== 'Cancelled' &&
                            selectedTicket.status !== 'CANCELLED' && (
                            <>
                                <div className="assign-engineer-section">

                                    <label htmlFor="engineer">
                                        {selectedTicket.engineer
                                            ? t('admin.allTicketsPage.reassignEngineer')
                                            : t('admin.allTicketsPage.assignEngineer')}
                                    </label>

                                    <select
                                        id="engineer"
                                        value={selectedEngineer}
                                        onChange={(e) => setSelectedEngineer(e.target.value)}
                                    >
                                        <option value="">
                                            {t('admin.allTicketsPage.selectEngineer')}
                                        </option>

                                        {engineers
                                            .filter(
                                                (engineer) =>
                                                    engineer.availability === 'Available' ||
                                                    engineer.id === selectedTicket.engineerId
                                            )
                                            .map((engineer) => (
                                                <option key={engineer.id} value={engineer.id}>
                                                    {engineer.name}
                                                </option>
                                            ))}
                                    </select>

                                </div>

                                <button
                                    className="reassign-btn"
                                    onClick={handleReassign}
                                    disabled={
                                        !selectedEngineer ||
                                        selectedEngineer === (selectedTicket.engineerId || '')
                                    }
                                >
                                    {selectedTicket.engineer
                                        ? t('admin.allTicketsPage.reassignTicket')
                                        : t('admin.allTicketsPage.assignEngineer')}
                                </button>
                            </>
                        )}

                        <p>
                            <strong>{t('admin.allTicketsPage.createdOn')}:</strong>{' '}
                            {formatAssignmentDate(selectedTicket.createdAt)}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.closedOn')}:</strong>{' '}
                            {selectedTicket.status === 'Closed' && selectedTicket.closedAt
                                ? formatAssignmentDate(selectedTicket.closedAt)
                                : '-'}
                        </p>

                        <div className="internal-remark-section">

                            <h3>
                                {t('admin.allTicketsPage.internalRemarksTitle')}
                            </h3>

                            <textarea
                                value={internalRemark}
                                onChange={(event) => {
                                    setInternalRemark(event.target.value);
                                    setRemarkError('');
                                }}
                                placeholder={t('admin.allTicketsPage.internalRemarkPlaceholder')}
                                rows={3}
                            />

                            {remarkError && (
                                <p className="remark-error">
                                    {remarkError}
                                </p>
                            )}

                            <button
                                type="button"
                                onClick={handleAddInternalRemark}
                                disabled={!internalRemark.trim()}
                            >
                                {t('admin.allTicketsPage.addInternalRemark')}
                            </button>

                            <div className="internal-remark-history">

                                <h4>
                                    {t('admin.allTicketsPage.previousRemarks')}
                                </h4>

                                {selectedTicket.internalRemarks?.length > 0 ? (
                                    selectedTicket.internalRemarks.map((remark, index) => (
                                        <div key={remark.timestamp || index} className="internal-remark-item">

                                            {editingRemarkTimestamp === remark.timestamp ? (
                                                <div className="edit-remark-container">

                                                    <textarea
                                                        value={editedRemarkText}
                                                        onChange={(event) =>
                                                            setEditedRemarkText(event.target.value)
                                                        }
                                                        rows={3}
                                                    />

                                                    <div className="remark-action-buttons">
                                                        <button
                                                            type="button"
                                                            className="save-remark-btn"
                                                            onClick={handleSaveEditedRemark}
                                                            disabled={!editedRemarkText.trim()}
                                                        >
                                                            Save
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="cancel-remark-btn"
                                                            onClick={handleCancelEditRemark}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>

                                                </div>
                                            ) : (
                                                <>
                                                    <p>{remark.description}</p>

                                                    <small>
                                                        {remark.author} •{' '}
                                                        {formatAssignmentDate(remark.timestamp)}

                                                        {remark.edited && (
                                                            <span className="remark-edited-label"> (Edited)</span>
                                                        )}
                                                    </small>

                                                    <div className="remark-action-buttons">

                                                        <button
                                                            type="button"
                                                            className="edit-remark-btn"
                                                            onClick={() => handleEditRemark(remark)}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="delete-remark-btn"
                                                            onClick={() =>
                                                                handleDeleteRemark(remark.timestamp)
                                                            }
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>
                                                </>
                                            )}

                                        </div>
                                    ))
                                ) : (
                                    <p>
                                        {t('admin.allTicketsPage.noInternalRemarks')}
                                    </p>
                                )}

                            </div>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AllTickets;


