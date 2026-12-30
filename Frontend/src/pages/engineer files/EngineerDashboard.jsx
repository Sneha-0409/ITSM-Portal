
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import {
    Ticket, Clock, CheckCircle, AlertTriangle,
    ArrowRight, CalendarDays, Activity
} from 'lucide-react';

import { useAdminData } from '../../context/AdminDataContext';
import './EngineerDashboard.css';

function EngineerDashboard() {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const { tickets, engineers } = useAdminData();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const engineer = engineers.find(
        (item) => item.eid === currentUser?.eid
    );

    const myTickets = useMemo(
        () => tickets.filter(
            (ticket) => ticket.engineerId === engineer?.id
        ),
        [tickets, engineer?.id]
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
            label: t('engineer.dashboard.totalAssigned'),
            value: myTickets.length,
            icon: Ticket,
            color: 'blue'
        },
        {
            label: t('engineer.dashboard.activeTickets'),
            value: activeTickets.length,
            icon: Clock,
            color: 'orange'
        },
        {
            label: t('engineer.dashboard.resolvedTickets'),
            value: resolvedTickets.length,
            icon: CheckCircle,
            color: 'green'
        },
        {
            label: t('engineer.dashboard.criticalPriority'),
            value: criticalTickets.length,
            icon: AlertTriangle,
            color: 'red'
        }
    ];

    const getPriorityClass = (priority) =>
        (priority || 'medium').toLowerCase();

    const getStatusClass = (status) =>
        (status || 'open').toLowerCase().replace(/\s+/g, '-');

    const getPriorityLabel = (priority) => {
        const key = (priority || '').toLowerCase();
        return t(`engineer.dashboard.priorities.${key}`, {
            defaultValue: priority
        });
    };

    const getStatusLabel = (status) => {
        const key = (status || '').toLowerCase().replace(/\s+/g, '');
        return t(`engineer.dashboard.statuses.${key}`, {
            defaultValue: status
        });
    };

    const formattedDate = new Date().toLocaleDateString(
        i18n.language?.startsWith('hi') ? 'hi-IN' : 'en-IN',
        {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }
    );

    return (
        <div className="engineer-page">

            <div className="engineer-welcome">
                <div>
                    <p className="engineer-eyebrow">
                        {t('engineer.dashboard.workspace')}
                    </p>

                    <h1>
                        {t('engineer.dashboard.welcome', {
                            name: currentUser?.name || engineer?.name || ''
                        })}
                    </h1>

                    <p>
                        {t('engineer.dashboard.overview')}
                    </p>
                </div>

                <div className="engineer-date">
                    <CalendarDays size={17} />
                    {formattedDate}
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
                            <h2>
                                {t('engineer.dashboard.recentlyAssigned')}
                            </h2>

                            <p>
                                {t('engineer.dashboard.latestRequests')}
                            </p>
                        </div>

                        <button
                            className="engineer-link-button"
                            onClick={() => navigate('/engineer/tickets')}
                        >
                            {t('engineer.dashboard.viewAll')}
                            <ArrowRight size={15} />
                        </button>
                    </div>

                    {recentTickets.length === 0 ? (
                        <div className="engineer-empty-state">
                            <Ticket size={32} />

                            <h3>
                                {t('engineer.dashboard.noTickets')}
                            </h3>

                            <p>
                                {t('engineer.dashboard.noTicketsDescription')}
                            </p>
                        </div>
                    ) : (
                        <div className="engineer-table-wrapper">
                            <table className="engineer-table">
                                <thead>
                                    <tr>
                                        <th>{t('engineer.dashboard.ticketId')}</th>
                                        <th>{t('engineer.dashboard.subject')}</th>
                                        <th>{t('engineer.dashboard.priority')}</th>
                                        <th>{t('engineer.dashboard.status')}</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentTickets.map((ticket) => (
                                        <tr
                                            key={ticket.id}
                                            onClick={() => navigate('/engineer/tickets')}
                                            className="engineer-clickable-row"
                                        >
                                            <td className="engineer-ticket-id">
                                                {ticket.ticketNumber || ticket.id}
                                            </td>

                                            <td>{ticket.subject}</td>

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
                            <h2>
                                {t('engineer.dashboard.workloadOverview')}
                            </h2>

                            <p>
                                {t('engineer.dashboard.ticketDistribution')}
                            </p>
                        </div>

                        <Activity size={19} />
                    </div>

                    <div className="engineer-workload-number">
                        <strong>{activeTickets.length}</strong>
                        <span>{t('engineer.dashboard.activeTickets')}</span>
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
                        <span>
                            <i className="legend-blue" />
                            {t('engineer.dashboard.active')}
                        </span>

                        <span>
                            <i className="legend-green" />
                            {t('engineer.dashboard.resolved')}
                        </span>
                    </div>

                    <div className="engineer-workload-breakdown">

                        <div>
                            <span>
                                {t('engineer.dashboard.activeTickets')}
                            </span>
                            <strong>{activeTickets.length}</strong>
                        </div>

                        <div>
                            <span>
                                {t('engineer.dashboard.resolvedClosed')}
                            </span>
                            <strong>{resolvedTickets.length}</strong>
                        </div>

                        <div>
                            <span>
                                {t('engineer.dashboard.criticalPriority')}
                            </span>
                            <strong>{criticalTickets.length}</strong>
                        </div>

                    </div>

                    <p className="engineer-workload-note">
                        {t('engineer.dashboard.workloadNote')}
                    </p>

                </div>

            </section>

            {criticalTickets.length > 0 && (
                <div className="engineer-alert">
                    <AlertTriangle size={20} />

                    <div>
                        <strong>
                            {t('engineer.dashboard.criticalAlertTitle')}
                        </strong>

                        <p>
                            {t('engineer.dashboard.criticalAlertDescription', {
                                count: criticalTickets.length
                            })}
                        </p>
                    </div>

                    <button onClick={() => navigate('/engineer/tickets')}>
                        {t('engineer.dashboard.reviewTickets')}
                        <ArrowRight size={15} />
                    </button>
                </div>
            )}

            <section className="engineer-quick-section">

                <h2>{t('engineer.dashboard.quickAccess')}</h2>

                <div className="engineer-quick-grid">

                    <button onClick={() => navigate('/engineer/tickets')}>
                        <Ticket size={20} />

                        <span>
                            <strong>
                                {t('engineer.dashboard.myAssignedTickets')}
                            </strong>

                            <small>
                                {t('engineer.dashboard.viewInvestigateTickets')}
                            </small>
                        </span>

                        <ArrowRight size={17} />
                    </button>

                    <button onClick={() => navigate('/engineer/history')}>
                        <Clock size={20} />

                        <span>
                            <strong>
                                {t('engineer.dashboard.ticketHistory')}
                            </strong>

                            <small>
                                {t('engineer.dashboard.reviewAssignmentHistory')}
                            </small>
                        </span>

                        <ArrowRight size={17} />
                    </button>

                    <button onClick={() => navigate('/engineer/knowledge-base')}>
                        <Activity size={20} />

                        <span>
                            <strong>
                                {t('engineer.dashboard.knowledgeBase')}
                            </strong>

                            <small>
                                {t('engineer.dashboard.troubleshootingGuidance')}
                            </small>
                        </span>

                        <ArrowRight size={17} />
                    </button>

                </div>
            </section>

            {engineer && (
                <p className="engineer-dashboard-footnote">
                    {t('engineer.dashboard.signedInAs', {
                        name: engineer.name,
                        id: engineer.eid
                    })}
                </p>
            )}

        </div>
    );
}

export default EngineerDashboard;
