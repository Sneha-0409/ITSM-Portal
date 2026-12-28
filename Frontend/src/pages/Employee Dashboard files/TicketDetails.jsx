
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAdminData } from '../../context/AdminDataContext.jsx';
import './TicketDetails.css';

function TicketDetails() {
    const navigate = useNavigate();
    const { ticketId } = useParams();
    const { t, i18n } = useTranslation();

    const {
        tickets,
        confirmTicket,
        reopenTicket,
        cancelTicket
    } = useAdminData();

    const [reopenReason, setReopenReason] = useState('');
    const [reopenError, setReopenError] = useState('');
    const [actionMessage, setActionMessage] = useState('');
    const [showCancelConfirmation, setShowCancelConfirmation] = useState(false);
    const [cancelError, setCancelError] = useState('');

    const ticket = tickets.find((item) => item.id === ticketId);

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
            'On Hold': 'common.onHold',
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

    const handleConfirmClose = () => {
        const success = confirmTicket(ticket.id);

        if (success) {
            setActionMessage(t('employee.ticketConfirmedClosed'));
        }
    };

    const handleCancelTicket = () => {
        const currentUser = JSON.parse(
            localStorage.getItem('currentUser') || 'null'
        );

        if (!currentUser || currentUser.role !== 'Employee') {
            setCancelError('Unable to verify employee account.');
            return;
        }

        const success = cancelTicket(ticket.id, currentUser.eid);

        if (success) {
            setShowCancelConfirmation(false);
            setCancelError('');
            setActionMessage('Your request has been cancelled successfully.');
        } else {
            setCancelError('Unable to cancel this ticket. Please try again.');
        }
    };

    const handleReopenTicket = () => {
        if (!reopenReason.trim()) {
            setReopenError(t('employee.reopenReasonRequired'));
            return;
        }

        const success = reopenTicket(ticket.id, reopenReason);

        if (success) {
            setReopenReason('');
            setReopenError('');
            setActionMessage(t('employee.ticketReopened'));
        } else {
            setReopenError(t('employee.reopenFailed'));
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

            {['Open', 'In Progress', 'On Hold', 'Reopened'].includes(ticket.status) &&
                ticket.employeeEid ===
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
