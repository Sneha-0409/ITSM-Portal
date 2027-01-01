
import './AdminDashboard.css';

import {
    Ticket,
    Clock,
    Users,
    AlertTriangle,
    CalendarDays,
    RefreshCw,
    CheckCircle
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

function AdminDashboard() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const currentDate = new Date().toLocaleDateString('en-GB');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const dateInputRef = useRef(null);

    const [tickets, setTickets] = useState([]);
    const [engineers, setEngineers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState('');

    useEffect(() => {
        const fetchAdminDashboardData = async () => {
            try {
                const token = localStorage.getItem('authToken');

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                const [ticketResponse, engineerResponse] = await Promise.all([
                    axios.get(
                        'http://localhost:3000/api/tickets',
                        config
                    ),
                    axios.get(
                        'http://localhost:3000/api/users/engineers',
                        config
                    )
                ]);

                const statusMap = {
                    OPEN: 'Open',
                    ASSIGNED: 'Open',
                    IN_PROGRESS: 'In Progress',
                    AWAITING_CONFIRMATION: 'Awaiting Confirmation',
                    RESOLVED: 'Awaiting Confirmation',
                    CLOSED: 'Closed',
                    REOPENED: 'Reopened',
                    CANCELLED: 'Cancelled'
                };

                const formattedTickets = ticketResponse.data.tickets.map(ticket => ({
                    ...ticket,
                    id: ticket.ticketNumber,
                    databaseId: ticket.id,
                    wasReopened: ticket.status === 'REOPENED',

                    priority: ticket.priority.charAt(0) +
                        ticket.priority.slice(1).toLowerCase(),

                    status: statusMap[ticket.status] || ticket.status,

                    engineer: ticket.assignedTo?.name || null,

                    createdOn: new Date(ticket.createdAt).toLocaleDateString('en-IN'),

                    assignedOn: ticket.assignedAt
                        ? new Date(ticket.assignedAt).toLocaleDateString('en-IN')
                        : null,

                    lastUpdated: new Date(ticket.updatedAt).toLocaleDateString('en-IN')
                }));

                setTickets(formattedTickets);
                setEngineers(engineerResponse.data.engineers || []);

            } catch (error) {
                console.error('Unable to load Admin Dashboard:', error);
                setFetchError(
                    error.response?.data?.message ||
                    'Unable to load dashboard data. Please refresh.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAdminDashboardData();
    }, []);

    // Calculate ticket SLA status using the backend deadline
    const getTicketSlaStatus = (ticket) => {
        if (!ticket.dueAt) {
            return 'Not Calculated';
        }

        const deadline = new Date(ticket.dueAt);

        if (Number.isNaN(deadline.getTime())) {
            return 'Not Calculated';
        }

        if (ticket.status === 'Cancelled') {
            return 'Stopped';
        }

        if (
            ticket.status === 'Resolved' ||
            ticket.status === 'Awaiting Confirmation' ||
            ticket.status === 'Closed'
        ) {
            if (!ticket.resolvedAt) {
                return 'Not Calculated';
            }

            const completionTime = new Date(ticket.resolvedAt);

            if (Number.isNaN(completionTime.getTime())) {
                return 'Not Calculated';
            }

            return completionTime <= deadline
                ? 'Met'
                : 'Breached';
        }

        return new Date() > deadline
            ? 'Breached'
            : 'Active';
    };

    // Filter tickets created on the selected date
    const selectedDateTickets = tickets.filter((ticket) => {
        if (!ticket.createdAt) return false;

        const ticketDate = new Date(ticket.createdAt);

        return (
            !Number.isNaN(ticketDate.getTime()) &&
            ticketDate.getDate() === selectedDate.getDate() &&
            ticketDate.getMonth() === selectedDate.getMonth() &&
            ticketDate.getFullYear() === selectedDate.getFullYear()
        );
    });

    const totalTickets = selectedDateTickets.length;

    const openTickets = selectedDateTickets.filter(
        ticket => ticket.status === 'Open'
    ).length;

    const inProgressTickets = selectedDateTickets.filter(
        ticket => ticket.status === 'In Progress'
    ).length;

    const awaitingConfirmationTickets = selectedDateTickets.filter(
        ticket =>
            ticket.status === 'Awaiting Confirmation' ||
            ticket.status === 'Resolved'
    ).length;

    const reopenedTickets = selectedDateTickets.filter(
        ticket => ticket.status === 'Reopened'
    ).length;

    const closedTickets = selectedDateTickets.filter(
        ticket => ticket.status === 'Closed'
    ).length;

    const now = new Date();

    // Tickets solved during the current month
    const ticketsSolvedThisMonth = tickets.filter((ticket) => {
        if (ticket.status !== 'Closed' || !ticket.closedAt) {
            return false;
        }

        const closedDate = new Date(ticket.closedAt);

        return (
            !Number.isNaN(closedDate.getTime()) &&
            closedDate.getMonth() === now.getMonth() &&
            closedDate.getFullYear() === now.getFullYear()
        );
    }).length;

    // Total tickets created during the current month
    const totalTicketsThisMonth = tickets.filter((ticket) => {
        if (!ticket.createdAt) {
            return false;
        }

        const createdDate = new Date(ticket.createdAt);

        return (
            !Number.isNaN(createdDate.getTime()) &&
            createdDate.getMonth() === now.getMonth() &&
            createdDate.getFullYear() === now.getFullYear()
        );
    }).length;

    // Percentage of monthly tickets solved
    const ticketsSolvedPercentage = totalTicketsThisMonth === 0
        ? 0
        : Math.min(
            100,
            Math.round(
                (ticketsSolvedThisMonth / totalTicketsThisMonth) * 100
            )
        );

    // Previous month's solved tickets
    const previousMonthDate = new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        1
    );

    const previousMonthTickets = tickets.filter((ticket) => {
        if (ticket.status !== 'Closed' || !ticket.closedAt) {
            return false;
        }

        const closedDate = new Date(ticket.closedAt);

        return (
            !Number.isNaN(closedDate.getTime()) &&
            closedDate.getMonth() === previousMonthDate.getMonth() &&
            closedDate.getFullYear() === previousMonthDate.getFullYear()
        );
    }).length;

    const ticketComparison = previousMonthTickets > 0
        ? ticketsSolvedThisMonth - previousMonthTickets
        : null;

    const cancelledTickets = tickets.filter(
        (ticket) => ticket.status === 'Cancelled'
    ).length;

    console.log(
        "Cancelled tickets:",
        tickets.filter(ticket => ticket.status === 'Cancelled')
    );

    const totalEngineers = engineers.filter((engineer) => {
        const availability = (
            engineer.engineerProfile?.availability || 'Available'
        ).trim().toLowerCase();

        return availability !== 'on leave';
    }).length;


    const slaTrackedTickets = tickets.filter(
        ticket => getTicketSlaStatus(ticket) !== 'Not Calculated' &&
            getTicketSlaStatus(ticket) !== 'Stopped'
    );

    const slaBreaches = slaTrackedTickets.filter(
        ticket => getTicketSlaStatus(ticket) === 'Breached'
    ).length;

    const withinSLATickets = slaTrackedTickets.filter(
        ticket => getTicketSlaStatus(ticket) === 'Met' ||
            getTicketSlaStatus(ticket) === 'Active'
    ).length;

    const withinSLAPercentage = slaTrackedTickets.length === 0
        ? 0
        : Math.round(
            (withinSLATickets / slaTrackedTickets.length) * 100
        );

    const slaTrackedCount = slaTrackedTickets.length;

    const getPercentage = (count) => {
        return totalTickets === 0
            ? 0
            : ((count / totalTickets) * 100).toFixed(1);
    };

    // const totalEngineers = engineers.length;

    // const slaBreaches = 0; // Placeholder until SLA logic is implemented

    const getStatusLabel = (status) => {
        const statusKeys = {
            Open: 'common.open',
            'In Progress': 'common.inProgress',
            'Awaiting Confirmation': 'common.awaitingConfirmation',
            AWAITING_CONFIRMATION: 'common.awaitingConfirmation',
            Resolved: 'common.awaitingConfirmation',
            RESOLVED: 'common.awaitingConfirmation',
            Reopened: 'admin.allTicketsPage.reopened',
            REOPENED: 'admin.allTicketsPage.reopened',
            Closed: 'common.closed',
            Pending: 'common.pending',
            Cancelled: 'common.cancelled',
            CANCELLED: 'common.cancelled'
        };

        return t(statusKeys[status] || status, {
            defaultValue: status
        });
    };

    const getPriorityLabel = (priority) => {
        const priorityKeys = {
            Low: 'common.low',
            Medium: 'common.medium',
            Critical: 'common.critical'
        };

        return t(priorityKeys[priority] || priority, {
            defaultValue: priority
        });
    };

    if (loading) {
        return (
            <div className="admin-dashboard-page">
                Loading Admin Dashboard...
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="admin-dashboard-page">
                <p>{fetchError}</p>
            </div>
        );
    }

    return (
        <div className="admin-dashboard-page">

            <div className="admin-welcome-section">

                <div className="admin-welcome-text">
                    <h1>{t('admin.dashboard')}</h1>

                    <div className="admin-subtitle">
                        <span className="admin-title-accent"></span>
                        <p>{t('admin.operationsOverview')}</p>
                    </div>
                </div>

                <div className="admin-date">
                    <CalendarDays
                        size={21}
                        onClick={() => dateInputRef.current?.showPicker()}
                        style={{ cursor: 'pointer' }}
                    />

                    <input
                        ref={dateInputRef}
                        type="date"
                        value={selectedDate.toLocaleDateString('en-CA')}
                        max={new Date().toLocaleDateString('en-CA')}
                        onChange={(e) => {
                            setSelectedDate(new Date(e.target.value + 'T00:00:00'));
                        }}
                    />
                </div>

            </div>


            <div className="admin-stats-grid">

                {/* Total Tickets */}
                <div
                    className="admin-stat-card total-tickets"
                    onClick={() => navigate('/admin/tickets')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            navigate('/admin/tickets');
                        }
                    }}
                >
                    <div className="admin-stat-header">
                        <Ticket size={27} />
                        <h3>Total Tickets</h3>
                    </div>

                    <div className="admin-stat-content">
                        <h2>{totalTickets}</h2>
                        <p>All registered tickets</p>
                    </div>

                    <div className="admin-stat-footer">
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

                {/* Open Tickets */}
                <div
                    className="admin-stat-card open-tickets"
                    onClick={() =>
                        navigate('/admin/tickets', {
                            state: { statusFilter: 'Open' }
                        })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            navigate('/admin/tickets', {
                                state: { statusFilter: 'Open' }
                            });
                        }
                    }}
                >
                    <div className="admin-stat-header">
                        <RefreshCw size={27} />
                        <h3>Open Tickets</h3>
                    </div>

                    <div className="admin-stat-content">
                        <h2>{openTickets}</h2>
                        <p>Awaiting resolution</p>
                    </div>

                    <div className="admin-stat-footer">
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

                {/* Technical Engineers */}
                <div
                    className="admin-stat-card technical-engineers"
                    onClick={() => navigate('/admin/engineers')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            navigate('/admin/engineers');
                        }
                    }}
                >
                    <div className="admin-stat-header">
                        <Users size={27} />
                        <h3>Technical Engineers</h3>
                    </div>

                    <div className="admin-stat-content">
                        <h2>{totalEngineers}</h2>
                        <p>Registered engineers</p>
                    </div>

                    <div className="admin-stat-footer">
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

                {/* SLA Breaches */}
                <div
                    className="admin-stat-card sla-breaches"
                    onClick={() => navigate('/admin/sla')}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            navigate('/admin/sla');
                        }
                    }}
                >
                    <div className="admin-stat-header">
                        <AlertTriangle size={27} />
                        <h3>SLA Breaches</h3>
                    </div>

                    <div className="admin-stat-content">
                        <h2>{slaBreaches}</h2>
                        <p>Tickets exceeding SLA</p>
                    </div>

                    <div className="admin-stat-footer">
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

            </div>

            <div className="admin-main-grid">

                <div className="admin-recent-tickets">

                    <div className="admin-section-header">
                        <h2>{t('admin.recentTickets')}</h2>

                        <button onClick={() => navigate('/admin/tickets')}>
                            {t('admin.viewAllTickets')}
                        </button>
                    </div>

                    <div className="admin-table-container">
                        <table className="admin-tickets-table">

                            <thead>
                                <tr>
                                    <th>{t('employee.ticketId')}</th>
                                    <th>{t('employee.subject')}</th>
                                    <th>{t('common.priority')}</th>
                                    <th>{t('common.status')}</th>
                                    <th>{t('admin.assignedEngineer')}</th>
                                </tr>
                            </thead>

                            <tbody>
                                {selectedDateTickets.map((ticket) => (
                                    <tr key={ticket.id} className="admin-recent-ticket-row">
                                        <td>{ticket.id}</td>

                                        <td>{ticket.subject}</td>

                                        <td>
                                            <span
                                                className={`priority-${ticket.priority.toLowerCase()}`}
                                            >
                                                {getPriorityLabel(ticket.priority)}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className={
                                                    ticket.status === 'Open'
                                                        ? 'status-open'
                                                        : ticket.status === 'Reopened'
                                                            ? 'status-reopened'
                                                            : ticket.status === 'Awaiting Confirmation'
                                                                ? 'status-awaiting-confirmation'
                                                                : ticket.status === 'In Progress'
                                                                    ? 'status-progress'
                                                                    : ticket.status === 'Closed'
                                                                        ? 'status-closed'
                                                                        : ticket.status === 'Cancelled'
                                                                            ? 'status-cancelled'
                                                                            : ''
                                                }
                                            >
                                                {getStatusLabel(ticket.status)}
                                            </span>
                                        </td>

                                        <td>
                                            {ticket.engineer || t('employee.notAssigned')}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                </div>

                <div className="admin-right-column">

                    <div className="admin-status-overview">
                        <div
                            className="admin-section-header"
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}
                        >
                            <h2>
                                <Ticket size={21} />
                                Tickets Solved
                            </h2>

                            <span style={{ color: '#64748b', fontSize: '15px' }}>
                                {new Date().toLocaleDateString('en-US', {
                                    month: 'short',
                                    year: 'numeric',
                                    timeZone: 'Asia/Kolkata'
                                })}
                            </span>
                        </div>

                        <div style={{ marginTop: '18px' }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                            }}>
                                <h2 style={{
                                    fontSize: '48px',
                                    margin: 0,
                                    color: '#16a34a'
                                }}>
                                    {ticketsSolvedThisMonth}
                                </h2>

                                {ticketComparison !== null && (
                                    <span
                                        style={{
                                            background: ticketComparison >= 0 ? '#dcfce7' : '#fee2e2',
                                            color: ticketComparison >= 0 ? '#15803d' : '#b91c1c',
                                            padding: '8px 14px',
                                            borderRadius: '10px',
                                            fontSize: '14px',
                                            fontWeight: '600',
                                            whiteSpace: 'nowrap'
                                        }}
                                    >
                                        {ticketComparison > 0
                                            ? `↑ ${ticketComparison} vs Prev. Month`
                                            : ticketComparison < 0
                                                ? `↓ ${Math.abs(ticketComparison)} vs Prev. Month`
                                                : 'No change vs Prev. Month'}
                                    </span>
                                )}

                            </div>

                            <div style={{
                                height: '8px',
                                background: '#e5e7eb',
                                borderRadius: '10px',
                                marginTop: '18px'
                            }}>
                                <div style={{
                                    width: `${ticketsSolvedPercentage}%`,
                                    height: '100%',
                                    background: '#16a34a',
                                    borderRadius: '10px'
                                }} />
                            </div>

                            <p style={{
                                marginTop: '8px',
                                marginBottom: '0',
                                fontSize: '13px',
                                color: '#64748b',
                                textAlign: 'right'
                            }}>
                                {ticketsSolvedPercentage}% of monthly tickets solved
                            </p>

                            <button
                                onClick={() => navigate('/admin/tickets', {
                                    state: { statusFilter: 'Closed' }
                                })}
                                style={{
                                    width: '100%',
                                    marginTop: '20px',
                                    padding: '10px',
                                    background: '#ffffff',
                                    border: '1px solid #cbd5e1',
                                    borderRadius: '9px',
                                    color: '#1e293b',
                                    fontSize: '15px',
                                    cursor: 'pointer'
                                }}
                            >
                                View Closed Tickets
                            </button>
                        </div>
                    </div>


                    <div className="admin-sla-overview">

                        <div className="sla-card-header">
                            <h2>{t('admin.slaOverview')}</h2>
                        </div>

                        <div className="sla-card-body">

                            <div className="sla-main-stat">
                                <h1>{withinSLAPercentage}%</h1>
                                <span>within SLA</span>
                            </div>

                            <div className="sla-progress-track">
                                <div
                                    className="sla-progress-met"
                                    style={{
                                        width: `${withinSLAPercentage}%`
                                    }}
                                />

                                <div
                                    className="sla-progress-breached"
                                    style={{
                                        width: `${slaTrackedCount === 0
                                                ? 0
                                                : (slaBreaches / slaTrackedCount) * 100
                                            }%`
                                    }}
                                />
                            </div>

                            <div className="sla-breakdown">

                                <div className="sla-breakdown-row">
                                    <div className="sla-breakdown-label">
                                        <span className="sla-dot met-dot"></span>
                                        <span>Within SLA</span>
                                    </div>
                                    <strong>{withinSLATickets}</strong>
                                </div>

                                <div className="sla-breakdown-row">
                                    <div className="sla-breakdown-label">
                                        <span className="sla-dot breached-dot"></span>
                                        <span>Breached</span>
                                    </div>
                                    <strong className="breached-count">
                                        {slaBreaches}
                                    </strong>
                                </div>

                            </div>

                            <div className="sla-card-footer">
                                <span>{slaTrackedCount} tracked tickets</span>

                                <button
                                    onClick={() => navigate('/admin/sla')}
                                >
                                    View SLA details →
                                </button>
                            </div>

                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
}

export default AdminDashboard;
