import './AdminDashboard.css';
import { useAdminData } from '../../context/AdminDataContext.jsx';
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
import { useState, useRef } from 'react';

function AdminDashboard() {
    const navigate = useNavigate();
    const currentDate = new Date().toLocaleDateString('en-GB');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const dateInputRef = useRef(null);

    const { tickets, engineers } = useAdminData();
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

    const getPercentage = (count) => {
        return totalTickets === 0
            ? 0
            : ((count / totalTickets) * 100).toFixed(1);
    };

    const totalEngineers = engineers.length;

    const slaBreaches = 0; // Placeholder until SLA logic is implemented

    return (
        <div className="admin-dashboard-page">

            <div className="admin-welcome-section">

                <div className="admin-welcome-text">
                    <h1>Admin Dashboard</h1>

                    <div className="admin-subtitle">
                        <span className="admin-title-accent"></span>
                        <p>Overview of IT Service Operations</p>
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
                        <h3>Total Tickets</h3>
                        <h2>{totalTickets}</h2>
                        <p>All registered tickets</p>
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
                        <h3>Open Tickets</h3>
                        <h2>{openTickets}</h2>
                        <p>Awaiting resolution</p>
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
                        <h3>Technical Engineers</h3>
                        <h2>{totalEngineers}</h2>
                        <p>Registered engineers</p>
                    </div>
                </div>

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
                    <div className="admin-stat-icon">
                        <AlertTriangle size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>SLA Breaches</h3>
                        <h2>{slaBreaches}</h2>
                        <p>Tickets exceeding SLA</p>
                    </div>
                </div>

            </div>

            <div className="admin-main-grid">

                <div className="admin-recent-tickets">

                    <div className="admin-section-header">
                        <h2>Recent Tickets</h2>
                        <button onClick={() => navigate('/admin/tickets')}>
                            View All Tickets
                        </button>
                    </div>

                    <div className="admin-table-container">
                        <table className="admin-tickets-table">

                            <thead>
                                <tr>
                                    <th>Ticket ID</th>
                                    <th>Subject</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Assigned Engineer</th>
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
                                                {ticket.priority}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className={
                                                    ticket.status === 'Open'
                                                        ? 'status-open'
                                                        : ticket.status === 'Resolved'
                                                            ? 'status-resolved'
                                                            : ticket.status === 'In Progress'
                                                                ? 'status-progress'
                                                                : ticket.status === 'On Hold'
                                                                    ? 'status-on-hold'
                                                                    : ''
                                                }
                                            >
                                                {ticket.status}
                                            </span>
                                        </td>

                                        <td>{ticket.engineer || 'Unassigned'}</td>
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
                                Ticket Status Overview
                            </h2>
                        </div>

                        <div className="admin-status-content">

                            <div
                                className="admin-donut-chart"
                                style={{
                                    background: totalTickets === 0
                                        ? '#e2e8f0'
                                        : `conic-gradient(
                #16a34a 0% ${getPercentage(resolvedTickets)}%,
                #2680dc ${getPercentage(resolvedTickets)}% ${Number(getPercentage(resolvedTickets)) + Number(getPercentage(inProgressTickets))}%,
                #eab308 ${Number(getPercentage(resolvedTickets)) + Number(getPercentage(inProgressTickets))}% ${Number(getPercentage(resolvedTickets)) + Number(getPercentage(inProgressTickets)) + Number(getPercentage(openTickets))}%,
                #9215a5 ${Number(getPercentage(resolvedTickets)) + Number(getPercentage(inProgressTickets)) + Number(getPercentage(openTickets))}% 100%
            )`
                                }}
                            >
                                <div className="admin-donut-hole">
                                    <h2>{totalTickets}</h2>
                                    <p>Total<br />Tickets</p>
                                </div>
                            </div>

                            <div className="admin-chart-legend">

                                <div className="legend-item">
                                    <span className="legend-color resolved-color"></span>
                                    <span>Resolved</span>
                                    <strong>{resolvedTickets} ({getPercentage(resolvedTickets)}%)</strong>
                                </div>

                                <div className="legend-item">
                                    <span className="legend-color progress-color"></span>
                                    <span>In Progress</span>
                                    <strong>{inProgressTickets} ({getPercentage(inProgressTickets)}%)</strong>
                                </div>

                                <div className="legend-item">
                                    <span className="legend-color open-color"></span>
                                    <span>Open</span>
                                    <strong>{openTickets} ({getPercentage(openTickets)}%)</strong>
                                </div>

                                <div className="legend-item">
                                    <span className="legend-color on-hold-color"></span>
                                    <span>On Hold</span>
                                    <strong>{onHoldTickets} ({getPercentage(onHoldTickets)}%)</strong>
                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="admin-sla-overview">
                        <div className="admin-section-header">
                            <h2>SLA Overview</h2>
                        </div>

                        <div className="admin-sla-content">

                            <div className="sla-within">
                                <div className="sla-icon success-icon">
                                    <CheckCircle size={32} />
                                </div>

                                <div>
                                    <h2>100%</h2>
                                    <p>Within SLA</p>
                                </div>
                            </div>

                            <div className="sla-breach">
                                <div className="sla-icon breach-icon">
                                    <AlertTriangle size={32} />
                                </div>

                                <div>
                                    <h2>0</h2>
                                    <p>Breaches</p>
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