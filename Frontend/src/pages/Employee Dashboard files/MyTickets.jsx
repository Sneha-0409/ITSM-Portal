import './MyTickets.css';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAdminData } from '../../context/AdminDataContext.jsx';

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

    //DD/MM/YYYY format
    if (typeof dateValue === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(dateValue)) {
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

    const { tickets } = useAdminData();

    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    // Show only tickets created by the logged-in employee.
    const employeeTickets = tickets.filter(
        (ticket) => ticket.employeeEid === currentUser?.eid
    );

    const ticketTabs = [
        { label: 'All Tickets', count: employeeTickets.length },
        {
            label: 'Open',
            count: employeeTickets.filter((ticket) => ticket.status === 'Open').length
        },
        {
            label: 'In Progress',
            count: employeeTickets.filter((ticket) => ticket.status === 'In Progress').length
        },
        {
            label: 'On Hold',
            count: employeeTickets.filter((ticket) => ticket.status === 'On Hold').length
        },
        {
            label: 'Awaiting Confirmation',
            count: employeeTickets.filter((ticket) => ticket.status === 'Awaiting Confirmation').length
        },
        {
            label: 'Closed',
            count: employeeTickets.filter((ticket) => ticket.status === 'Closed').length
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

        // console.log('Selected date range:', selectedDateRange);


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

        // const matchesDateRange = (() => {
        //     if (selectedDateRange === 'All Time') {
        //         return true;
        //     }

        //     const today = new Date();
        //     const ticketDate = new Date(ticket.createdOn);

        //     const days = Number(selectedDateRange.split(' ')[1]);

        //     const differenceInTime = today - ticketDate;
        //     const differenceInDays = differenceInTime / (1000 * 60 * 60 * 24);

        //     return differenceInDays <= days && differenceInDays >= 0;
        // })();

        return (
            matchesTab &&
            matchesSearch &&
            matchesCategory &&
            matchesPriority &&
            matchesStatus &&
            matchesDateRange
        );
    });

    // Pagination configuration
    const ticketsPerPage = 3;

    const totalTickets = filteredTickets.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalTickets / ticketsPerPage)
    );

    // Keep the current page within the valid range
    const effectivePage = Math.min(currentPage, totalPages);

    const startIndex = (effectivePage - 1) * ticketsPerPage;

    const endIndex = Math.min(
        startIndex + ticketsPerPage,
        totalTickets
    );

    // Tickets displayed on the current page
    const paginatedTickets = filteredTickets.slice(
        startIndex,
        endIndex
    );

    return (
        <div className="my-tickets-page">

            <div className="tickets-heading">
                <div>
                    <h1>My Tickets</h1>
                    <div className="tickets-welcome">
                        <div className="tickets-divider"></div>
                        <p>View, track and manage your service requests</p>
                    </div>
                </div>

                <button
                    className="create-request-btn"
                    onClick={() => navigate('/create-request')}
                >
                    + Create New Request
                </button>

            </div>

            <div className="tickets-panel">

                <div className="ticket-tabs">
                    <div className="tabs">
                        {ticketTabs.map((tab) => (
                            <button
                                key={tab.label}
                                className={activeTab === tab.label ? 'active' : ''}
                                // onClick={() => setActiveTab(tab.label)}
                                onClick={() => {
                                    setActiveTab(tab.label);
                                }}
                            >
                                {tab.label}
                                <span className="count">({tab.count})</span>
                            </button>
                        ))}
                    </div>

                    <div className="ticket-filters">
                        <div className="search-box">
                            <input type="text"
                                placeholder="Search by Ticket ID, Subject or Keyword"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <select className="search-optn"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="All Categories">All Categories</option>
                            <option value="Hardware">Hardware</option>
                            <option value="Software">Software</option>
                            <option value="Others">Others</option>
                        </select>

                        <select className="search-optn"
                            value={selectedPriority}
                            onChange={(e) => setSelectedPriority(e.target.value)}
                        >
                            <option value="All Priorities">All Priorities</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="Critical">Critical</option>
                        </select>

                        {/* <select className="search-optn"
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                        >
                            <option value="All Statuses">All Statuses</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="On Hold">On Hold</option>
                            <option value="Awaiting Confirmation">Awaiting Confirmation</option>
                            <option value="Closed">Closed</option>
                        </select> */}

                        <select className="search-optn"
                            value={selectedDateRange}
                            onChange={(e) => setSelectedDateRange(e.target.value)}
                        >
                            <option value="All Time">All Time</option>
                            <option value="Last 7 Days">Last 7 Days</option>
                            <option value="Last 30 Days">Last 30 Days</option>
                            <option value="Last 90 Days">Last 90 Days</option>
                        </select>

                    </div>

                    <div className="tickets-table-container">
                        <table className="tickets-table">

                            <thead>
                                <tr>
                                    <th>Ticket ID</th>
                                    <th>Subject</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Created On</th>
                                    <th>Assigned On</th>
                                    <th>Last Updated</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {paginatedTickets.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="9"
                                            style={{ textAlign: 'center', padding: '25px' }}
                                        >
                                            No tickets found.
                                        </td>
                                    </tr>
                                ) : (
                                    paginatedTickets.map((ticket) => (
                                        <tr key={ticket.id}>
                                            <td>{ticket.id}</td>
                                            <td>{ticket.subject}</td>
                                            <td>{ticket.category}</td>
                                            <td>{ticket.priority}</td>
                                            <td>{ticket.status}</td>
                                            <td>{ticket.createdOn}</td>

                                            <td>
                                                {ticket.engineer
                                                    ? formatAssignmentDate(ticket.assignedAt)
                                                    : 'Not assigned'}
                                            </td>

                                            <td>{ticket.createdOn}</td>

                                            <td>
                                                <button
                                                    onClick={() => navigate(`/my-tickets/${ticket.id}`)}
                                                >
                                                    View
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
                            Showing {totalTickets === 0 ? 0 : startIndex + 1}
                            {' – '}
                            {endIndex} of {totalTickets} tickets
                        </span>

                        <div className="pagination-controls">

                            <button
                                className="page-btn"
                                disabled={effectivePage === 1}
                                onClick={() => setCurrentPage(effectivePage - 1)}
                            >
                                ‹
                            </button>

                            {Array.from(
                                { length: totalPages },
                                (_, index) => index + 1
                            ).map((page) => (
                                <button
                                    key={page}
                                    className={`page-btn ${effectivePage === page ? 'active' : ''}`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                className="page-btn"
                                disabled={effectivePage === totalPages}
                                onClick={() => setCurrentPage(effectivePage + 1)}
                            >
                                ›
                            </button>

                        </div>
                    </div>

                </div>
            </div>
        </div>

    );
}

export default MyTickets;