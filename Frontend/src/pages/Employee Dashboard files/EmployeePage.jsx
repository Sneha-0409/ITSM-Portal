import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmployeePage.css';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

import {
    Ticket,
    RefreshCw,
    Hourglass,
    CircleCheck,
    Plus,
    Laptop,
    Download,
    Monitor,
    ChevronRight,
    ArrowRight,
    Headphones,
    Headset,
    CalendarDays
} from 'lucide-react';

const parseTicketDate = (dateValue) => {
    if (!dateValue) return null;

    const [day, month, year] = dateValue.split('/').map(Number);

    if (!day || !month || !year) return null;

    return new Date(year, month - 1, day);
};

const formatDateForInput = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

function Employee() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [hasSelectedDate, setHasSelectedDate] = useState(false);
    const dateInputRef = useRef(null);
    const { t } = useTranslation();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );


    // Get tickets belonging to the logged-in employee
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState('');

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const token = localStorage.getItem('authToken');

                const response = await axios.get(
                    'http://localhost:3000/api/tickets',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const statusMap = {
                    OPEN: 'Open',
                    ASSIGNED: 'Open',
                    IN_PROGRESS: 'In Progress',
                    AWAITING_CONFIRMATION: 'Awaiting Confirmation',
                    RESOLVED: 'Awaiting Confirmation',
                    CLOSED: 'Closed',
                    REOPENED: 'Reopened'
                };

                const formattedTickets = response.data.tickets.map(ticket => ({
                    ...ticket,
                    id: ticket.ticketNumber,
                    databaseId: ticket.id,
                    category: ticket.category.charAt(0) +
                        ticket.category.slice(1).toLowerCase(),
                    priority: ticket.priority.charAt(0) +
                        ticket.priority.slice(1).toLowerCase(),
                    status: statusMap[ticket.status] || ticket.status,
                    createdOn: new Date(ticket.createdAt).toLocaleDateString('en-IN')
                }));

                setTickets(formattedTickets);

            } catch (error) {
                console.error('Unable to fetch employee tickets:', error);
                setFetchError('Unable to load your tickets. Please refresh the page.');
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, []);

    // Tickets returned by the backend belong to the logged-in employee.
    const myTickets = tickets;

    // Filter tickets created on the selected date
    const selectedDateTickets = myTickets.filter((ticket) => {
        const ticketDate = parseTicketDate(ticket.createdOn);

        return (
            ticketDate &&
            ticketDate.getFullYear() === selectedDate.getFullYear() &&
            ticketDate.getMonth() === selectedDate.getMonth() &&
            ticketDate.getDate() === selectedDate.getDate()
        );
    });

    // Summary card counts for the selected date
    // Overall ticket counts for the logged-in employee
    const myOpenTickets = myTickets.filter(
        (ticket) => ticket.status === 'Open'
    ).length;

    const myInProgressTickets = myTickets.filter(
        (ticket) => ticket.status === 'In Progress'
    ).length;

    const myPendingTickets = myTickets.filter(
        (ticket) =>
            ticket.status === 'Awaiting Confirmation' ||
            ticket.status === 'Pending'
    ).length;

    // Total tickets across all dates
    const totalTickets = myTickets.length;

    // Display tickets sorted by newest first
    const recentTickets = [...selectedDateTickets].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    // Default view: show only 5 tickets.
    // Manually selected date: show all tickets from that date.
    const displayedTickets = hasSelectedDate
        ? recentTickets
        : recentTickets.slice(0, 5);

    const resetDateFilter = () => {
        setSelectedDate(new Date());
        setHasSelectedDate(false);
    };

    const navigate = useNavigate();

    if (loading) {
        return (
            <main className="dashboard-content">
                Loading your dashboard...
            </main>
        );
    }

    if (fetchError) {
        return (
            <main className="dashboard-content">
                <p>{fetchError}</p>
            </main>
        );
    }

    return (
        <main className="dashboard-content">
            <div className="dashboard-page-heading">
                <h1>{t('employee.dashboard')}</h1>

                <div className="dashboard-date">

                    <CalendarDays
                        size={25}
                        onClick={() => dateInputRef.current?.showPicker()}
                        className="calendar-icon"
                    />

                    <input
                        ref={dateInputRef}
                        id="dashboard-date-input"
                        type="date"
                        value={formatDateForInput(selectedDate)}
                        max={formatDateForInput(new Date())}
                        onChange={(e) => {
                            if (!e.target.value) return;

                            const [year, month, day] = e.target.value.split('-').map(Number);

                            setSelectedDate(new Date(year, month - 1, day));
                            setHasSelectedDate(true);
                        }}
                    />
                    {hasSelectedDate && (
                        <button
                            type="button"
                            className="reset-date-btn"
                            onClick={resetDateFilter}
                        >
                            {t('common.resetDate')}
                        </button>
                    )}
                </div>

            </div>

            <div className="welcome-section">
                <div className="dash-divider"></div>
                <p className="welcome-msg">
                    {t('employee.welcomeBack')}, {currentUser?.name || 'Employee'}!
                </p>
            </div>


            {/* Ticket Summary Cards */}



            <div className="employee-summary-grid">

                {/* My Tickets */}
                <div className="employee-summary-card">
                    <div className="employee-summary-header">
                        <Ticket size={23} />
                        <h3>{t('employee.myTickets')}</h3>
                    </div>

                    <div className="employee-summary-content">
                        <h2>{totalTickets}</h2>
                        <p>All requests raised by you</p>
                    </div>

                    <div
                        className="employee-summary-footer"
                        onClick={() =>
                            navigate('/my-tickets', {
                                state: { status: 'All Tickets' }
                            })
                        }
                    >
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

                {/* Open Tickets */}
                <div className="employee-summary-card">
                    <div className="employee-summary-header">
                        <Ticket size={23} />
                        <h3>{t('common.open')}</h3>
                    </div>

                    <div className="employee-summary-content">
                        <h2>{myOpenTickets}</h2>
                        <p>Yet to be taken up</p>
                    </div>

                    <div
                        className="employee-summary-footer"
                        onClick={() =>
                            navigate('/my-tickets', {
                                state: { status: 'Open' }
                            })
                        }
                    >
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

                {/* In Progress */}
                <div className="employee-summary-card">
                    <div className="employee-summary-header">
                        <RefreshCw size={23} />
                        <h3>{t('common.inProgress')}</h3>
                    </div>

                    <div className="employee-summary-content">
                        <h2>{myInProgressTickets}</h2>
                        <p>Being worked on by IT team</p>
                    </div>

                    <div
                        className="employee-summary-footer"
                        onClick={() =>
                            navigate('/my-tickets', {
                                state: { status: 'In Progress' }
                            })
                        }
                    >
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

                {/* Awaiting Confirmation */}
                <div className="employee-summary-card">
                    <div className="employee-summary-header">
                        <Hourglass size={23} />
                        <h3>{t('common.awaitingConfirmation')}</h3>
                    </div>

                    <div className="employee-summary-content">
                        <h2>{myPendingTickets}</h2>
                        <p>Pending your approval to close</p>
                    </div>

                    <div
                        className="employee-summary-footer"
                        onClick={() =>
                            navigate('/my-tickets', {
                                state: { status: 'Awaiting Confirmation' }
                            })
                        }
                    >
                        <span>View details</span>
                        <span>→</span>
                    </div>
                </div>

            </div>

            <div className="dashboard-lower-section">

                <div className="recent-tickets-card">

                    <div className="section-heading">

                        <div className="heading-left">
                            <Ticket size={25} />
                            <h2>{t('employee.myRecentTickets')}</h2>
                        </div>

                        <button
                            className="view-all-btn"
                            onClick={() => navigate('/my-tickets')}
                        >
                            {t('employee.viewAllTickets')}
                            <ArrowRight size={20} />
                        </button>

                    </div>

                    <table className="recent-tickets-table">

                        <thead>
                            <tr>
                                <th>{t('employee.ticketId')}</th>
                                <th>{t('employee.subject')}</th>
                                <th>{t('common.category')}</th>
                                <th>{t('common.status')}</th>
                                <th>{t('employee.lastUpdated')}</th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentTickets.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="empty-tickets-message">
                                        {t('employee.noTicketsCreated')}
                                    </td>
                                </tr>
                            ) : (
                                displayedTickets.map((ticket) => (
                                    <tr
                                        key={ticket.id}
                                        onClick={() => navigate(`/my-tickets/${ticket.databaseId}`)}
                                        className="clickable-ticket-row"
                                    >
                                        <td>{ticket.id}</td>
                                        <td>{ticket.subject}</td>
                                        <td>
                                            {t(`common.${ticket.category.toLowerCase()}`)}
                                        </td>
                                        <td>
                                            <span className={`status ${ticket.status.toLowerCase().replace(' ', '-')}`}>
                                                {t(
                                                    `common.${ticket.status === 'In Progress'
                                                        ? 'inProgress'
                                                        : ticket.status === 'Awaiting Confirmation'
                                                            ? 'awaitingConfirmation'
                                                            : ticket.status.toLowerCase().replaceAll(' ', '')
                                                    }`,
                                                    { defaultValue: ticket.status }
                                                )}
                                            </span>
                                        </td>
                                        <td>{ticket.createdOn}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="quick-actions-card">

                    <div className="section-heading">
                        <div className="heading-left">
                            <Headphones size={25} />
                            <h2>{t('employee.exploreITServices')}</h2>
                        </div>
                    </div>

                    <div className="quick-actions-grid">

                        <div className="quick-action">
                            <Plus size={35} />
                            <span>{t('employee.raiseServiceRequests')}</span>
                            <p>{t('employee.submitITRequests')}</p>
                        </div>

                        <div className="quick-action">
                            <Laptop size={35} />
                            <span>{t('employee.reportITIssues')}</span>
                            <p>{t('employee.reportTechnicalProblems')}</p>
                        </div>

                        <div className="quick-action">
                            <Monitor size={35} />
                            <span>{t('employee.manageITAssets')}</span>
                            <p>{t('employee.viewAssignedAssets')}</p>
                        </div>

                        <div className="quick-action">
                            <Headset size={35} />
                            <span>{t('employee.knowledgeAndSupport')}</span>
                            <p>{t('employee.exploreFAQs')}</p>
                        </div>

                    </div>

                </div>

            </div>

        </main>
    );
}

export default Employee;