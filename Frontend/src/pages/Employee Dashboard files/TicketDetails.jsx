
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './TicketDetails.css';

function TicketDetails() {
    const navigate = useNavigate();
    const { ticketId } = useParams();
    const { t, i18n } = useTranslation();

    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState('');

    useEffect(() => {
        const fetchTicketDetails = async () => {
            try {
                const token = localStorage.getItem('authToken');

                const response = await axios.get(
                    `http://localhost:3000/api/tickets/${ticketId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = response.data.ticket;

                const activityHistory = (response.data.activity || []).map(log => {
                    const actionLabels = {
                        CREATE: 'Ticket Created',
                        ASSIGN: 'Ticket Assigned',
                        UPDATE_STATUS: 'Ticket Status Updated'
                    };

                    return {
                        action: actionLabels[log.action] || log.action,
                        description: log.description || '',
                        date: new Date(log.createdAt).toLocaleDateString('en-IN'),
                        time: new Date(log.createdAt).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit'
                        })
                    };
                });

                const statusMap = {
                    OPEN: 'Open',
                    ASSIGNED: 'Open',
                    IN_PROGRESS: 'In Progress',
                    AWAITING_CONFIRMATION: 'Awaiting Confirmation',
                    RESOLVED: 'Resolved',
                    CLOSED: 'Closed',
                    REOPENED: 'Reopened',
                    CANCELLED: 'Cancelled'
                };

                setTicket({
                    ...data,
                    id: data.ticketNumber,
                    databaseId: data.id,
                    category: data.category.charAt(0) +
                        data.category.slice(1).toLowerCase(),
                    priority: data.priority.charAt(0) +
                        data.priority.slice(1).toLowerCase(),
                    status: statusMap[data.status] || data.status,
                    createdOn: new Date(data.createdAt).toLocaleDateString('en-IN'),
                    engineer: data.assignedTo?.name || null,
                    assignedTo: data.assignedTo?.name || null,
                    assignedAt: data.assignedAt,
                    activity: activityHistory
                });

            } catch (error) {
                console.error('Unable to fetch ticket details:', error);
                setFetchError(
                    error.response?.data?.message ||
                    'Unable to load ticket details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTicketDetails();
    }, [ticketId]);

    const [reopenReason, setReopenReason] = useState('');
    const [reopenError, setReopenError] = useState('');
    const [actionMessage, setActionMessage] = useState('');
    const [showCancelConfirmation, setShowCancelConfirmation] = useState(false);
    const [cancelError, setCancelError] = useState('');

    // const ticket = tickets.find((item) => item.id === ticketId);

    const language = i18n.resolvedLanguage || i18n.language;

    const formatAssignmentDate = (date) => {
        if (!date) return t('employee.historicalDateUnavailable');

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return t('employee.dateUnavailable');
        }

        return parsedDate.toLocaleString(
            language === 'hi' ? 'hi-IN' : 'en-IN',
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

    const getStatusLabel = (status) => {
        const statusKeys = {
            'Open': 'common.open',
            'In Progress': 'common.inProgress',
            'Awaiting Confirmation': 'common.awaitingConfirmation',
            'Closed': 'common.closed',
            'Pending': 'common.pending'
        };

        return t(statusKeys[status] || status, {
            defaultValue: status
        });
    };

    const getCategoryLabel = (category) => {
        const categoryKeys = {
            Hardware: 'common.hardware',
            Software: 'common.software',
            Others: 'common.others'
        };

        return t(categoryKeys[category] || category, {
            defaultValue: category
        });
    };

    const getPriorityLabel = (priority) => {
        const priorityKeys = {
            Low: 'common.low',
            Medium: 'common.medium',
            High: 'common.high',
            Critical: 'common.critical'
        };

        return t(priorityKeys[priority] || priority, {
            defaultValue: priority
        });
    };

    const handleConfirmClose = async () => {
        try {
            const token = localStorage.getItem('authToken');

            await axios.patch(
                `http://localhost:3000/api/tickets/${ticket.databaseId}/confirm`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTicket(prev => ({
                ...prev,
                status: 'Closed'
            }));

            setActionMessage(t('employee.ticketConfirmedClosed'));

        } catch (error) {
            console.error('Unable to confirm ticket:', error);
            setActionMessage(
                error.response?.data?.message || 'Unable to confirm ticket.'
            );
        }
    };

    const handleCancelTicket = async () => {
        try {
            const token = localStorage.getItem('authToken');

            await axios.patch(
                `http://localhost:3000/api/tickets/${ticket.databaseId}/cancel`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTicket(prev => ({
                ...prev,
                status: 'Cancelled',
                assignedTo: null,
                engineer: null,
                assignedAt: null
            }));

            setShowCancelConfirmation(false);
            setCancelError('');
            setActionMessage('Your request has been cancelled successfully.');

        } catch (error) {
            console.error('Unable to cancel ticket:', error);

            setCancelError(
                error.response?.data?.message || 'Unable to cancel this ticket.'
            );
        }
    };

    const handleReopenTicket = async () => {
        if (!reopenReason.trim()) {
            setReopenError(t('employee.reopenReasonRequired'));
            return;
        }

        try {
            const token = localStorage.getItem('authToken');

            await axios.patch(
                `http://localhost:3000/api/tickets/${ticket.databaseId}/reopen`,
                {
                    reason: reopenReason.trim()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTicket(prev => ({
                ...prev,
                status: 'Reopened',
                engineer: null,
                assignedTo: null,
                assignedAt: null
            }));

            setReopenReason('');
            setReopenError('');
            setActionMessage(t('employee.ticketReopened'));

        } catch (error) {
            console.error('Unable to reopen ticket:', error);
            setReopenError(
                error.response?.data?.message || t('employee.reopenFailed')
            );
        }
    };

    const getActivityAction = (action) => {
        const activityKeys = {
            'Ticket Created': 'employee.activityActions.ticketCreated',
            'Ticket Assigned': 'employee.activityActions.ticketAssigned',
            'Ticket Resolved': 'employee.activityActions.ticketResolved',
            'Work in Progress': 'employee.activityActions.workInProgress',
            'Ticket Reopened': 'employee.activityActions.ticketReopened',
            'Ticket Closed': 'employee.activityActions.ticketClosed'
        };

        return t(activityKeys[action] || action, {
            defaultValue: action
        });
    };

    const getActivityDescription = (description) => {
        const activityKeys = {
            'Your ticket has been successfully submitted.':
                'employee.activityDescriptions.ticketSubmitted',

            'Ticket submitted by employee.':
                'employee.activityDescriptions.ticketSubmittedByEmployee',

            'Your ticket has been assigned to the Network Support Team.':
                'employee.activityDescriptions.networkAssigned',

            'Your ticket has been assigned to the Hardware Support Team.':
                'employee.activityDescriptions.hardwareAssigned',

            'Your ticket has been assigned to the Software Support Team.':
                'employee.activityDescriptions.softwareAssigned',

            'The printer issue has been resolved after technical inspection.':
                'employee.activityDescriptions.printerResolved',

            'The technical engineer is investigating the email authentication issue.':
                'employee.activityDescriptions.emailInvestigation'
        };

        return t(activityKeys[description] || description, {
            defaultValue: description
        });
    };

    if (loading) {
        return (
            <div className="ticket-details-page">
                Loading ticket details...
            </div>
        );
    }

    if (fetchError) {
        return (
            <div className="ticket-details-page">
                <button
                    className="back-to-tickets"
                    onClick={() => navigate('/my-tickets')}
                >
                    ← {t('employee.backToMyTickets')}
                </button>

                <h2>{fetchError}</h2>
            </div>
        );
    }


    if (!ticket) {
        return (
            <div className="ticket-details-page">
                <button
                    className="back-to-tickets"
                    onClick={() => navigate('/my-tickets')}
                >
                    ← {t('employee.backToMyTickets')}
                </button>

                <h2>{t('employee.ticketNotFound')}</h2>
                <p>{t('employee.requestedTicketNotFound')}</p>
            </div>
        );
    }

    return (
        <div className="ticket-details-page">

            <div className="ticket-details-heading">
                <button
                    className="back-to-tickets"
                    onClick={() => navigate('/my-tickets')}
                >
                    ← {t('employee.backToMyTickets')}
                </button>

                <h1>{t('employee.ticketDetails')}</h1>
                <span>{ticket.id}</span>
            </div>

            <div className="ticket-info-card">
                <h2>{ticket.subject}</h2>

                <div className="ticket-info-grid">

                    <div>
                        <label>{t('employee.ticketId')}</label>
                        <p>{ticket.id}</p>
                    </div>

                    <div>
                        <label>{t('common.category')}</label>
                        <p>{getCategoryLabel(ticket.category)}</p>
                    </div>

                    <div>
                        <label>{t('common.priority')}</label>
                        <p>{getPriorityLabel(ticket.priority)}</p>
                    </div>

                    <div>
                        <label>{t('common.status')}</label>
                        <p className={`status-badge ${ticket.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {getStatusLabel(ticket.status)}
                        </p>
                    </div>

                    <div>
                        <label>{t('employee.createdOn')}</label>
                        <p>{ticket.createdOn}</p>
                    </div>

                </div>
            </div>

            {/*Comment  */}

            {console.log("Complete ticket data:", ticket)}
            {console.log("Ticket status:", ticket.status)}
            {console.log("Ticket employeeEid:", ticket.employeeEid)}
            {console.log(
                "Logged-in EID:",
                JSON.parse(localStorage.getItem('currentUser') || 'null')?.eid
            )}

            {['Open', 'In Progress', 'Reopened'].includes(ticket.status) &&
                ticket.createdBy?.employeeId ===
                JSON.parse(localStorage.getItem('currentUser') || 'null')?.eid && (
                    <div className="employee-cancel-section">
                        <button
                            type="button"
                            className="cancel-request-button"
                            onClick={() => {
                                setCancelError('');
                                setShowCancelConfirmation(true);
                            }}
                        >
                            Cancel Ticket
                        </button>
                    </div>
                )}

            <div className="ticket-description-card">
                <h2>{t('employee.issueDescription')}</h2>
                <p>{ticket.description}</p>
            </div>

            {ticket.resolutionNote && (
                <div className="ticket-resolution-card">
                    <h2>{t('employee.resolutionDetails')}</h2>

                    <div>
                        <label>{t('employee.resolutionNote')}</label>
                        <p>{ticket.resolutionNote}</p>
                    </div>

                    <div>
                        <label>{t('employee.resolvedBy')}</label>
                        <p>
                            {ticket.resolvedBy ||
                                ticket.engineer ||
                                t('employee.technicalEngineer')}
                        </p>
                    </div>

                    <div>
                        <label>{t('employee.resolvedOn')}</label>
                        <p>{formatAssignmentDate(ticket.resolvedAt)}</p>
                    </div>
                </div>
            )}

            <div className="ticket-assignment-card">
                <h2>{t('employee.assignmentDetails')}</h2>

                <div className="assignment-grid">

                    <div>
                        <label>{t('employee.assignedTechnicalEngineer')}</label>
                        <p>
                            {ticket.engineer ||
                                ticket.assignedTo ||
                                t('employee.notAssigned')}
                        </p>
                    </div>

                    <div>
                        <label>{t('employee.assignedTeam')}</label>
                        <p>
                            {ticket.assignedTeam ||
                                t('employee.notSpecified')}
                        </p>
                    </div>

                    <div>
                        <label>{t('employee.assignedOn')}</label>
                        <p>
                            {ticket.engineer || ticket.assignedTo
                                ? formatAssignmentDate(ticket.assignedAt)
                                : t('employee.notAssigned')}
                        </p>
                    </div>

                </div>
            </div>

            {ticket.status === 'Awaiting Confirmation' && (
                <div className="employee-confirmation-card">
                    <h2>{t('employee.verifyResolution')}</h2>

                    <p>{t('employee.verifyResolutionDescription')}</p>

                    <div className="employee-confirmation-actions">
                        <button
                            className="confirm-close-button"
                            onClick={handleConfirmClose}
                        >
                            {t('employee.confirmAndClose')}
                        </button>
                    </div>

                    <div className="employee-reopen-section">
                        <h3>{t('employee.issueStillNotResolved')}</h3>

                        <p>{t('employee.reopenTicketDescription')}</p>

                        <textarea
                            value={reopenReason}
                            onChange={(event) => {
                                setReopenReason(event.target.value);
                                setReopenError('');
                            }}
                            placeholder={t('employee.reopenReasonPlaceholder')}
                            rows={4}
                        />

                        {reopenError && (
                            <p className="employee-reopen-error">
                                {reopenError}
                            </p>
                        )}

                        <button
                            className="reopen-ticket-button"
                            onClick={handleReopenTicket}
                        >
                            {t('employee.reopenTicket')}
                        </button>
                    </div>
                </div>
            )}

            {actionMessage && (
                <div className="employee-action-message">
                    {actionMessage}
                </div>
            )}

            {showCancelConfirmation && (
                <div className="cancel-confirmation-overlay">
                    <div className="cancel-confirmation-modal">
                        <h2>Cancel Ticket?</h2>

                        <p>
                            Are you sure you want to cancel this ticket?
                            This action will stop further processing of your request.
                        </p>

                        {cancelError && (
                            <p className="employee-reopen-error">
                                {cancelError}
                            </p>
                        )}

                        <div className="cancel-confirmation-actions">
                            <button
                                type="button"
                                className="cancel-modal-back"
                                onClick={() => {
                                    setShowCancelConfirmation(false);
                                    setCancelError('');
                                }}
                            >
                                Go Back
                            </button>

                            <button
                                type="button"
                                className="cancel-modal-confirm"
                                onClick={handleCancelTicket}
                            >
                                Yes, Cancel Ticket
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="ticket-activity-card">
                <h2>{t('employee.ticketActivity')}</h2>

                <div className="activity-timeline">
                    {(ticket.activity || []).map((item, index) => (
                        <div className="activity-item" key={index}>

                            <div className="activity-marker"></div>

                            <div className="activity-content">
                                <h3>{getActivityAction(item.action)}</h3>

                                <span>
                                    {item.date} | {item.time}
                                </span>

                                <p>{getActivityDescription(item.description)}</p>
                            </div>

                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default TicketDetails;
