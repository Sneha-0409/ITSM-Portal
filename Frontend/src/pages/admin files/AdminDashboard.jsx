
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
                    REOPENED: 'Reopened'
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

    const totalTickets = tickets.length;

    const openTickets = tickets.filter(
        ticket => ticket.status === 'Open'
    ).length;

    const inProgressTickets = tickets.filter(
        ticket => ticket.status === 'In Progress'
    ).length;

    const awaitingConfirmationTickets = tickets.filter(
        (ticket) =>
            ticket.status === 'Awaiting Confirmation' ||
            ticket.status === 'Resolved'
    ).length;

    const reopenedTickets = tickets.filter(
        (ticket) => ticket.status === 'Reopened'
    ).length;

    const totalEngineers = engineers.length;

    const slaBreaches = tickets.filter(
        ticket => ticket.slaBreached === true
    ).length;

    const slaTrackedTickets = tickets.filter(
        ticket => ticket.dueAt
    );

    const withinSLATickets = slaTrackedTickets.filter(
        ticket => !ticket.slaBreached
    ).length;

    const withinSLAPercentage = slaTrackedTickets.length === 0
        ? 0
        : Math.round(
            (withinSLATickets / slaTrackedTickets.length) * 100
        );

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
            Pending: 'common.pending'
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
                    <div className="admin-stat-icon">
                        <Ticket size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>{t('admin.totalTickets')}</h3>
                        <h2>{totalTickets}</h2>
                        <p>{t('admin.allRegisteredTickets')}</p>
                    </div>
                </div>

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
                    <div className="admin-stat-icon">
                        <RefreshCw size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>{t('admin.openTickets')}</h3>
                        <h2>{openTickets}</h2>
                        <p>{t('admin.awaitingResolution')}</p>
                    </div>
                </div>

                <div
                    className="admin-stat-card reopened-tickets"
                    onClick={() =>
                        navigate('/admin/tickets', {
                            state: { statusFilter: 'Reopened' }
                        })
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            navigate('/admin/tickets', {
                                state: { statusFilter: 'Reopened' }
                            });
                        }
                    }}
                >
                    <div className="admin-stat-icon">
                        <RefreshCw size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>{t('admin.allTicketsPage.reopened')}</h3>
                        <h2>{reopenedTickets}</h2>
                        <p>Tickets reopened by employees</p>
                    </div>
                </div>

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
                    <div className="admin-stat-icon">
                        <Users size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>{t('admin.technicalEngineers')}</h3>
                        <h2>{totalEngineers}</h2>
                        <p>{t('admin.registeredEngineers')}</p>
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
                                {tickets.map((ticket) => (
                                    <tr key={ticket.id}>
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

                        <div className="admin-section-header">
                            <h2>
                                <Ticket size={21} />
                                {t('admin.ticketStatusOverview')}
                            </h2>
                        </div>

                        <div className="admin-status-content">

                            <div
                                className="admin-donut-chart"
                                style={{
                                    background: totalTickets === 0
                                        ? '#e2e8f0'
                                        : `conic-gradient(
                                            #16a34a 0% ${getPercentage(awaitingConfirmationTickets)}%,
                                            #2680dc ${getPercentage(awaitingConfirmationTickets)}% ${Number(getPercentage(awaitingConfirmationTickets)) + Number(getPercentage(inProgressTickets))}%,
                                            #eab308 ${Number(getPercentage(awaitingConfirmationTickets)) + Number(getPercentage(inProgressTickets))}% ${Number(getPercentage(awaitingConfirmationTickets)) + Number(getPercentage(inProgressTickets)) + Number(getPercentage(openTickets))}%,
                                            #9215a5 ${Number(getPercentage(awaitingConfirmationTickets)) + Number(getPercentage(inProgressTickets)) + Number(getPercentage(openTickets))}% 100%
                                        )`
                                }}
                            >
                                <div className="admin-donut-hole">
                                    <h2>{totalTickets}</h2>
                                    <p>
                                        {t('admin.total')}
                                        <br />
                                        {t('admin.tickets')}
                                    </p>
                                </div>
                            </div>

                            <div className="admin-chart-legend">

                                <div className="legend-item">
                                    <span className="legend-color resolved-color"></span>
                                    <span>{t('common.awaitingConfirmation')}</span>
                                    <strong>
                                        {awaitingConfirmationTickets} ({getPercentage(awaitingConfirmationTickets)}%)
                                    </strong>
                                </div>

                                <div className="legend-item">
                                    <span className="legend-color progress-color"></span>
                                    <span>{t('common.inProgress')}</span>
                                    <strong>
                                        {inProgressTickets} ({getPercentage(inProgressTickets)}%)
                                    </strong>
                                </div>

                                <div className="legend-item">
                                    <span className="legend-color open-color"></span>
                                    <span>{t('common.open')}</span>
                                    <strong>
                                        {openTickets} ({getPercentage(openTickets)}%)
                                    </strong>
                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="admin-sla-overview">

                        <div className="admin-section-header">
                            <h2>{t('admin.slaOverview')}</h2>
                        </div>

                        <div className="admin-sla-content">

                            <div className="sla-within">
                                <div className="sla-icon success-icon">
                                    <CheckCircle size={32} />
                                </div>

                                <div>
                                    <h2>{withinSLAPercentage}%</h2>
                                    <p>{t('admin.withinSLA')}</p>
                                </div>
                            </div>

                            <div className="sla-breach">
                                <div className="sla-icon breach-icon">
                                    <AlertTriangle size={32} />
                                </div>

                                <div>
                                    <h2>{slaBreaches}</h2>
                                    <p>{t('admin.breaches')}</p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default AdminDashboard;
