
import './MyTickets.css';
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const formatAssignmentDate = (date) => {
    if (!date) return 'Historical date unavailable';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return 'Date unavailable';
    }

    return parsedDate.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
};

const parseTicketDate = (dateValue) => {
    if (!dateValue) return null;

    if (
        typeof dateValue === 'string' &&
        /^\d{2}\/\d{2}\/\d{4}$/.test(dateValue)
    ) {
        const [day, month, year] = dateValue.split('/').map(Number);
        return new Date(year, month - 1, day);
    }

    const parsedDate = new Date(dateValue);

    if (Number.isNaN(parsedDate.getTime())) {
        return null;
    }

    return new Date(
        parsedDate.getFullYear(),
        parsedDate.getMonth(),
        parsedDate.getDate()
    );
};

function MyTickets() {
    const navigate = useNavigate();
    const location = useLocation();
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

                const formattedTickets = response.data.tickets.map(ticket => {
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

                    return {
                        ...ticket,
                        id: ticket.ticketNumber,
                        databaseId: ticket.id,
                        category: ticket.category.charAt(0) +
                            ticket.category.slice(1).toLowerCase(),
                        priority: ticket.priority.charAt(0) +
                            ticket.priority.slice(1).toLowerCase(),
                        status: statusMap[ticket.status] || ticket.status,
                        createdOn: new Date(ticket.createdAt).toLocaleDateString('en-IN'),
                        assignedAt: ticket.assignedAt,
                        engineer: ticket.assignedTo?.name || null,
                        updatedOn: new Date(ticket.updatedAt).toLocaleDateString('en-IN')
                    };
                });

                setTickets(formattedTickets);

            } catch (error) {
                console.error('Unable to fetch tickets:', error);
                setFetchError('Unable to load tickets. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, []);

    const { t } = useTranslation();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const employeeTickets = tickets;

    // Keep original English values for filtering.
    const ticketTabs = [
        { label: 'All Tickets', count: employeeTickets.length },
        {
            label: 'Open',
            count: employeeTickets.filter(
                (ticket) => ticket.status === 'Open'
            ).length
        },
        {
            label: 'In Progress',
            count: employeeTickets.filter(
                (ticket) => ticket.status === 'In Progress'
            ).length
        },
        {
            label: 'Awaiting Confirmation',
            count: employeeTickets.filter(
                (ticket) => ticket.status === 'Awaiting Confirmation'
            ).length
        },
        {
            label: 'Closed',
            count: employeeTickets.filter(
                (ticket) => ticket.status === 'Closed'
            ).length
        },
        {
            label: 'Cancelled',
            count: employeeTickets.filter(
                (ticket) => ticket.status === 'Cancelled'
            ).length
        }
    ];

    const [activeTab, setActiveTab] = useState(
        location.state?.status ?? 'All Tickets'
    );

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [selectedPriority, setSelectedPriority] = useState('All Priorities');
    const [selectedStatus, setSelectedStatus] = useState('All Statuses');
    const [selectedDateRange, setSelectedDateRange] = useState('All Time');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredTickets = employeeTickets.filter((ticket) => {
        const matchesTab =
            activeTab === 'All Tickets' ||
            ticket.status === activeTab;

        const matchesSearch =
            ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.subject.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === 'All Categories' ||
            ticket.category === selectedCategory;

        const matchesPriority =
            selectedPriority === 'All Priorities' ||
            ticket.priority === selectedPriority;

        const matchesStatus =
            selectedStatus === 'All Statuses' ||
            ticket.status === selectedStatus;

        const matchesDateRange =
            selectedDateRange === 'All Time' ||
            (() => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                const ticketDate = parseTicketDate(ticket.createdOn);

                if (!ticketDate) return false;

                const days = Number(selectedDateRange.split(' ')[1]);

                const startDate = new Date(today);
                startDate.setDate(today.getDate() - (days - 1));

                return ticketDate >= startDate && ticketDate <= today;
            })();

        return (
            matchesTab &&
            matchesSearch &&
            matchesCategory &&
            matchesPriority &&
            matchesStatus &&
            matchesDateRange
        );
    });

    const ticketsPerPage = 5;
    const totalTickets = filteredTickets.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalTickets / ticketsPerPage)
    );

    const effectivePage = Math.min(currentPage, totalPages);
    const startIndex = (effectivePage - 1) * ticketsPerPage;

    const endIndex = Math.min(
        startIndex + ticketsPerPage,
        totalTickets
    );

    const paginatedTickets = filteredTickets.slice(
        startIndex,
        endIndex
    );

    // Translation labels for tab values.
    const getTabLabel = (label) => {
        const keys = {
            'All Tickets': 'employee.allTickets',
            'Open': 'common.open',
            'In Progress': 'common.inProgress',
            'Awaiting Confirmation': 'common.awaitingConfirmation',
            'Closed': 'common.closed',
            'Cancelled': 'common.cancelled'
        };

        return t(keys[label] || label);
    };

    const getCategoryLabel = (category) => {
        const keys = {
            Hardware: 'common.hardware',
            Software: 'common.software',
            Others: 'common.others'
        };

        return t(keys[category] || category);
    };

    const getStatusLabel = (status) => {
        const keys = {
            Open: 'common.open',
            'In Progress': 'common.inProgress',
            'Awaiting Confirmation': 'common.awaitingConfirmation',
            Closed: 'common.closed',
            Cancelled: 'common.cancelled',
            Pending: 'common.pending'
        };

        return t(keys[status] || status);
    };

    if (loading) {
        return <div className="my-tickets-page">Loading tickets...</div>;
    }

    if (fetchError) {
        return <div className="my-tickets-page">{fetchError}</div>;
    }

    return (
        <div className="my-tickets-page">

            <div className="tickets-heading">
                <div>
                    <h1>{t('employee.myTickets')}</h1>

                    <div className="tickets-welcome">
                        <div className="tickets-divider"></div>
                        <p>{t('employee.trackManageRequests')}</p>
                    </div>
                </div>

                <button
                    className="create-request-btn"
                    onClick={() => navigate('/create-request')}
                >
                    + {t('employee.createNewRequest')}
                </button>
            </div>

            <div className="tickets-panel">

                <div className="ticket-tabs">
                    <div className="tabs">
                        {ticketTabs.map((tab) => (
                            <button
                                key={tab.label}
                                className={
                                    activeTab === tab.label ? 'active' : ''
                                }
                                onClick={() => {
                                    setActiveTab(tab.label);
                                    setCurrentPage(1);
                                }}
                            >
                                {getTabLabel(tab.label)}
                                <span className="count">
                                    ({tab.count})
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="ticket-filters">

                        <div className="search-box">
                            <input
                                type="text"
                                placeholder={t('employee.searchTickets')}
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(1);
                                }}
                            />
                        </div>

                        <select
                            className="search-optn"
                            value={selectedCategory}
                            onChange={(e) => {
                                setSelectedCategory(e.target.value);
                                setCurrentPage(1);
                            }}
                        >
                            <option value="All Categories">
                                {t('employee.allCategories')}
                            </option>
                            <option value="Hardware">
                                {t('common.hardware')}
                            </option>
                            <option value="Software">
                                {t('common.software')}
                            </option>
                            <option value="Others">
                                {t('common.others')}
                            </option>
                        </select>

                        <select
                            className="search-optn"
                            value={selectedPriority}
                            onChange={(e) => {
                                setSelectedPriority(e.target.value);
                                setCurrentPage(1);
                            }}
                        >
                            <option value="All Priorities">
                                {t('employee.allPriorities')}
                            </option>
                            <option value="Low">
                                {t('common.low')}
                            </option>
                            <option value="Medium">
                                {t('common.medium')}
                            </option>
                            <option value="Critical">
                                {t('common.critical')}
                            </option>
                        </select>

                        <select
                            className="search-optn"
                            value={selectedDateRange}
                            onChange={(e) => {
                                setSelectedDateRange(e.target.value);
                                setCurrentPage(1);
                            }}
                        >
                            <option value="All Time">
                                {t('employee.allTime')}
                            </option>
                            <option value="Last 7 Days">
                                {t('employee.last7Days')}
                            </option>
                            <option value="Last 30 Days">
                                {t('employee.last30Days')}
                            </option>
                            <option value="Last 90 Days">
                                {t('employee.last90Days')}
                            </option>
                        </select>

                    </div>
                </div>

                <div className="tickets-table-container">
                    <table className="tickets-table">

                        <thead>
                            <tr>
                                <th>{t('employee.ticketId')}</th>
                                <th>{t('employee.subject')}</th>
                                <th>{t('common.category')}</th>
                                <th>{t('common.priority')}</th>
                                <th>{t('common.status')}</th>
                                <th>{t('employee.createdOn')}</th>
                                <th>{t('employee.assignedOn')}</th>
                                <th>{t('employee.lastUpdated')}</th>
                                <th>{t('common.actions')}</th>
                            </tr>
                        </thead>

                        <tbody>
                            {paginatedTickets.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="9"
                                        style={{
                                            textAlign: 'center',
                                            padding: '25px'
                                        }}
                                    >
                                        {t('employee.noTicketsFound')}
                                    </td>
                                </tr>
                            ) : (
                                paginatedTickets.map((ticket) => (
                                    <tr key={ticket.id}>
                                        <td>{ticket.id}</td>
                                        <td>{ticket.subject}</td>
                                        <td>
                                            {getCategoryLabel(ticket.category)}
                                        </td>
                                        <td>
                                            {t(
                                                `common.${String(ticket.priority).toLowerCase()}`
                                            )}
                                        </td>
                                        <td>
                                            {getStatusLabel(ticket.status)}
                                        </td>
                                        <td>{ticket.createdOn}</td>

                                        <td>
                                            {ticket.engineer
                                                ? formatAssignmentDate(
                                                    ticket.assignedAt
                                                )
                                                : t('employee.notAssigned')}
                                        </td>

                                        <td>{ticket.updatedOn}</td>

                                        <td>
                                            <button
                                                onClick={() =>
                                                    navigate(
                                                        `/my-tickets/${ticket.databaseId}`
                                                    )
                                                }
                                            >
                                                {t('common.view')}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>
                </div>

                <div className="tickets-pagination">

                    <span>
                        {t('employee.showing')}{' '}
                        {totalTickets === 0 ? 0 : startIndex + 1}
                        {' – '}
                        {endIndex} {t('employee.of')}{' '}
                        {totalTickets} {t('employee.tickets')}
                    </span>

                    <div className="pagination-controls">

                        <button
                            className="page-btn"
                            disabled={effectivePage === 1}
                            onClick={() =>
                                setCurrentPage(effectivePage - 1)
                            }
                        >
                            ‹
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                key={page}
                                className={`page-btn ${effectivePage === page ? 'active' : ''
                                    }`}
                                onClick={() => setCurrentPage(page)}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            className="page-btn"
                            disabled={effectivePage === totalPages}
                            onClick={() =>
                                setCurrentPage(effectivePage + 1)
                            }
                        >
                            ›
                        </button>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default MyTickets;
