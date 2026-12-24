
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Ticket, Clock, CheckCircle, AlertTriangle,
    ArrowRight, CalendarDays, Activity
} from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import './EngineerDashboard.css';

const CURRENT_ENGINEER_NAME = 'Amit Verma';

function EngineerDashboard() {
    const navigate = useNavigate();
    const { tickets, engineers } = useAdminData();

    const engineer = engineers.find(
        (item) => item.name === CURRENT_ENGINEER_NAME
    );

    const myTickets = useMemo(
        () => tickets.filter(
            (ticket) => ticket.engineer === CURRENT_ENGINEER_NAME
        ),
        [tickets]
    );

    const activeTickets = myTickets.filter(
        (ticket) => ['Open', 'In Progress'].includes(ticket.status)
    );

    const resolvedTickets = myTickets.filter(
        (ticket) => ['Resolved', 'Closed'].includes(ticket.status)
    );

    const criticalTickets = myTickets.filter(
        (ticket) => ticket.priority === 'Critical'
    );

    const recentTickets = [...myTickets]
        .sort((a, b) => {
            const dateA = new Date(a.createdAt || a.createdOn || 0);
            const dateB = new Date(b.createdAt || b.createdOn || 0);
            return dateB - dateA;
        })
        .slice(0, 5);

    const stats = [
        {
            label: 'Total Assigned',
            value: myTickets.length,
            icon: Ticket,
            color: 'blue'
        },
        {
            label: 'Active Tickets',
            value: activeTickets.length,
            icon: Clock,
            color: 'orange'
        },
        {
            label: 'Resolved Tickets',
            value: resolvedTickets.length,
            icon: CheckCircle,
            color: 'green'
        },
        {
            label: 'Critical Priority',
            value: criticalTickets.length,
            icon: AlertTriangle,
            color: 'red'
        }
    ];

    const getPriorityClass = (priority) =>
        (priority || 'medium').toLowerCase();

    const getStatusClass = (status) =>
        (status || 'open').toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="engineer-page">
            <div className="engineer-welcome">
                <div>
                    <p className="engineer-eyebrow">ENGINEER WORKSPACE</p>
                    <h1>Welcome back, {CURRENT_ENGINEER_NAME}</h1>
                    <p>Here is an overview of your assigned IT service tickets.</p>
                </div>

                <div className="engineer-date">
                    <CalendarDays size={17} />
                    {new Date().toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                    })}
                </div>
            </div>

            <section className="engineer-stats-grid">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div className="engineer-stat-card" key={stat.label}>
                            <div className={`engineer-stat-icon ${stat.color}`}>
                                <Icon size={21} />
                            </div>
                            <div>
                                <p>{stat.label}</p>
                                <h2>{stat.value}</h2>
                            </div>
                        </div>
                    );
                })}
            </section>

            <section className="engineer-dashboard-grid">
                <div className="engineer-panel engineer-recent-panel">
                    <div className="engineer-panel-header">
                        <div>
                            <h2>Recently Assigned Tickets</h2>
                            <p>Your latest assigned service requests</p>
                        </div>
                        <button
                            className="engineer-link-button"
                            onClick={() => navigate('/engineer/tickets')}
                        >
                            View all <ArrowRight size={15} />
                        </button>
                    </div>

                    {recentTickets.length === 0 ? (
                        <div className="engineer-empty-state">
                            <Ticket size={32} />
                            <h3>No tickets assigned</h3>
                            <p>Tickets assigned to you by the Admin will appear here.</p>
                        </div>
                    ) : (
                        <div className="engineer-table-wrapper">
                            <table className="engineer-table">
                                <thead>
                                    <tr>
                                        <th>Ticket ID</th>
                                        <th>Subject</th>
                                        <th>Priority</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentTickets.map((ticket) => (
                                        <tr
                                            key={ticket.id}
                                            onClick={() => navigate('/engineer/tickets')}
                                            className="engineer-clickable-row"
                                        >
                                            <td className="engineer-ticket-id">{ticket.id}</td>
                                            <td>{ticket.subject}</td>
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
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <div className="engineer-panel engineer-workload-panel">
                    <div className="engineer-panel-header">
                        <div>
                            <h2>Workload Overview</h2>
                            <p>Your current ticket distribution</p>
                        </div>
                        <Activity size={19} />
                    </div>

                    <div className="engineer-workload-number">
                        <strong>{activeTickets.length}</strong>
                        <span>Active tickets</span>
                    </div>

                    <div className="engineer-progress-track">
                        <div
                            className="engineer-progress-fill"
                            style={{
                                width: myTickets.length
                                    ? `${(activeTickets.length / myTickets.length) * 100}%`
                                    : '0%'
                            }}
                        />
                    </div>

                    <div className="engineer-workload-legend">
                        <span><i className="legend-blue" /> Active</span>
                        <span><i className="legend-green" /> Resolved</span>
                    </div>

                    <div className="engineer-workload-breakdown">
                        <div>
                            <span>Active tickets</span>
                            <strong>{activeTickets.length}</strong>
                        </div>
                        <div>
                            <span>Resolved / Closed</span>
                            <strong>{resolvedTickets.length}</strong>
                        </div>
                        <div>
                            <span>Critical priority</span>
                            <strong>{criticalTickets.length}</strong>
                        </div>
                    </div>

                    <p className="engineer-workload-note">
                        Workload is calculated from tickets currently assigned to your account.
                    </p>
                </div>
            </section>

            {criticalTickets.length > 0 && (
                <div className="engineer-alert">
                    <AlertTriangle size={20} />
                    <div>
                        <strong>Critical tickets require attention</strong>
                        <p>
                            You currently have {criticalTickets.length} critical-priority
                            ticket(s) assigned to you.
                        </p>
                    </div>
                    <button onClick={() => navigate('/engineer/tickets')}>
                        Review tickets <ArrowRight size={15} />
                    </button>
                </div>
            )}

            <section className="engineer-quick-section">
                <h2>Quick Access</h2>
                <div className="engineer-quick-grid">
                    <button onClick={() => navigate('/engineer/tickets')}>
                        <Ticket size={20} />
                        <span><strong>My Assigned Tickets</strong><small>View and investigate tickets</small></span>
                        <ArrowRight size={17} />
                    </button>
                    <button onClick={() => navigate('/engineer/history')}>
                        <Clock size={20} />
                        <span><strong>Ticket History</strong><small>Review assignment history</small></span>
                        <ArrowRight size={17} />
                    </button>
                    <button onClick={() => navigate('/engineer/knowledge-base')}>
                        <Activity size={20} />
                        <span><strong>Knowledge Base</strong><small>Find troubleshooting guidance</small></span>
                        <ArrowRight size={17} />
                    </button>
                </div>
            </section>

            {engineer && (
                <p className="engineer-dashboard-footnote">
                    Signed in as {engineer.name} · {engineer.id}
                </p>
            )}
        </div>
    );
}

export default EngineerDashboard;
