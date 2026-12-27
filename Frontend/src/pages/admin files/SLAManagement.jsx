
import './SLAManagement.css';
import { useAdminData } from '../../context/AdminDataContext.jsx';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

function SLAManagement() {
    const { t, i18n } = useTranslation();

    const { tickets } = useAdminData();
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    const slaDurations = {
        Critical: 4,
        High: 8,
        Medium: 24,
        Low: 48
    };

    // Translate priority labels
    const getPriorityLabel = (priority) => {
        const keys = {
            Critical: 'common.critical',
            High: 'common.high',
            Medium: 'common.medium',
            Low: 'common.low'
        };

        return t(keys[priority] || priority, { defaultValue: priority });
    };

    // Translate SLA status
    const getSlaStatusLabel = (status) => {
        const keys = {
            'Not Calculated': 'admin.slaPage.notCalculated',
            Met: 'admin.slaPage.met',
            Breached: 'admin.slaPage.breached',
            Active: 'admin.slaPage.active'
        };

        return t(keys[status] || status, { defaultValue: status });
    };

    // Get SLA deadline
    const getSlaDeadline = (ticket) => {
        if (!ticket.createdAt || !slaDurations[ticket.priority]) {
            return null;
        }

        const deadline = new Date(ticket.createdAt);

        deadline.setHours(
            deadline.getHours() + slaDurations[ticket.priority]
        );

        return deadline;
    };

    // Calculate SLA status
    const getSlaStatus = (ticket) => {
        const deadline = getSlaDeadline(ticket);

        if (!deadline) {
            return 'Not Calculated';
        }

        if (ticket.status === 'Resolved') {
            if (!ticket.resolvedAt) {
                return 'Not Calculated';
            }

            const resolvedTime = new Date(ticket.resolvedAt);

            return resolvedTime <= deadline
                ? 'Met'
                : 'Breached';
        }

        return currentTime > deadline
            ? 'Breached'
            : 'Active';
    };

    // Get remaining time
    const getRemainingTime = (ticket) => {
        const deadline = getSlaDeadline(ticket);

        if (!deadline || getSlaStatus(ticket) !== 'Active') {
            return '-';
        }

        const remainingMilliseconds = deadline - currentTime;

        const hours = Math.floor(
            remainingMilliseconds / (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (remainingMilliseconds % (1000 * 60 * 60)) / (1000 * 60)
        );

        return t('admin.slaPage.remainingTime', {
            hours,
            minutes
        });
    };

    // Format deadline according to selected language
    const formatDeadline = (date) => {
        if (!date) {
            return t('admin.slaPage.notCalculated');
        }

        return date.toLocaleString(
            i18n.language === 'hi' ? 'hi-IN' : 'en-IN'
        );
    };

    return (
        <div className="sla-management-page">

            {/* Page Header */}
            <div className="sla-page-header">
                <h1>{t('admin.slaPage.title')}</h1>

                <p>
                    {t('admin.slaPage.subtitle')}
                </p>
            </div>

            {/* SLA Summary Cards */}
            <div className="sla-summary-cards">

                <div className="sla-card">
                    <h3>{t('admin.slaPage.totalTickets')}</h3>
                    <h2>{tickets.length}</h2>
                </div>

                <div className="sla-card">
                    <h3>{t('admin.slaPage.slaMet')}</h3>

                    <h2>
                        {
                            tickets.filter(
                                ticket => getSlaStatus(ticket) === 'Met'
                            ).length
                        }
                    </h2>
                </div>

                <div className="sla-card">
                    <h3>{t('admin.slaPage.slaBreached')}</h3>

                    <h2>
                        {
                            tickets.filter(
                                ticket => getSlaStatus(ticket) === 'Breached'
                            ).length
                        }
                    </h2>
                </div>

            </div>

            {/* SLA Policies */}
            <div className="sla-policies-section">

                <h2>{t('admin.slaPage.policiesTitle')}</h2>

                <p>
                    {t('admin.slaPage.policiesSubtitle')}
                </p>

                <div className="sla-policies-grid">

                    <div className="sla-policy-card">
                        <span className="sla-priority critical">
                            {getPriorityLabel('Critical')}
                        </span>

                        <h3>4 {t('admin.slaPage.hours')}</h3>

                        <p>{t('admin.slaPage.resolutionDeadline')}</p>
                    </div>

                    <div className="sla-policy-card">
                        <span className="sla-priority high">
                            {getPriorityLabel('High')}
                        </span>

                        <h3>8 {t('admin.slaPage.hours')}</h3>

                        <p>{t('admin.slaPage.resolutionDeadline')}</p>
                    </div>

                    <div className="sla-policy-card">
                        <span className="sla-priority medium">
                            {getPriorityLabel('Medium')}
                        </span>

                        <h3>24 {t('admin.slaPage.hours')}</h3>

                        <p>{t('admin.slaPage.resolutionDeadline')}</p>
                    </div>

                    <div className="sla-policy-card">
                        <span className="sla-priority low">
                            {getPriorityLabel('Low')}
                        </span>

                        <h3>48 {t('admin.slaPage.hours')}</h3>

                        <p>{t('admin.slaPage.resolutionDeadline')}</p>
                    </div>

                </div>

            </div>

            {/* SLA Monitoring */}
            <div className="sla-monitoring-section">

                <h2>{t('admin.slaPage.monitoringTitle')}</h2>

                <p>
                    {t('admin.slaPage.monitoringSubtitle')}
                </p>

                <div className="sla-table-container">

                    <table className="sla-table">

                        <thead>
                            <tr>
                                <th>{t('admin.slaPage.ticketId')}</th>
                                <th>{t('admin.slaPage.priority')}</th>
                                <th>{t('admin.slaPage.resolutionDeadline')}</th>
                                <th>{t('admin.slaPage.timeRemaining')}</th>
                                <th>{t('admin.slaPage.slaStatus')}</th>
                            </tr>
                        </thead>

                        <tbody>

                            {tickets.map((ticket) => {
                                const status = getSlaStatus(ticket);

                                return (
                                    <tr key={ticket.id}>

                                        <td>{ticket.id}</td>

                                        <td>
                                            <span
                                                className={`sla-priority ${ticket.priority.toLowerCase()}`}
                                            >
                                                {getPriorityLabel(ticket.priority)}
                                            </span>
                                        </td>

                                        <td>
                                            {formatDeadline(getSlaDeadline(ticket))}
                                        </td>

                                        <td>
                                            {getRemainingTime(ticket)}
                                        </td>

                                        <td>
                                            <span
                                                className={`sla-status ${status === 'Met'
                                                    ? 'met'
                                                    : status === 'Breached'
                                                        ? 'breached'
                                                        : 'pending'
                                                    }`}
                                            >
                                                {getSlaStatusLabel(status)}
                                            </span>
                                        </td>

                                    </tr>
                                );
                            })}

                            {tickets.length === 0 && (
                                <tr>
                                    <td colSpan="5">
                                        {t('admin.slaPage.noTickets')}
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default SLAManagement;
