import './MyTickets.css';
import { useState } from 'react';

function MyTickets() {

    const ticketTabs = [
        { label: 'All Tickets', count: 8 },
        { label: 'Open', count: 3 },
        { label: 'In Progress', count: 2 },
        { label: 'Resolved', count: 5 }
    ];

    const [activeTab, setActiveTab] = useState('All Tickets');

    const [searchTerm, setSearchTerm] = useState('');

    const [selectedCategory, setSelectedCategory] = useState('All Categories');

    const [selectedPriority, setSelectedPriority] = useState('All Priorities');

    const [selectedStatus, setSelectedStatus] = useState('All Statuses');

    const [selectedDateRange, setSelectedDateRange] = useState('All Time');

    const [currentPage, setCurrentPage] = useState(1);

    const tickets = [
        {
            id: 'INC-1025',
            subject: 'Network connectivity issue',
            category: 'Network',
            priority: 'High',
            status: 'Open',
            createdOn: '2026-12-15'
        },
        {
            id: 'INC-1026',
            subject: 'Printer not working',
            category: 'Hardware',
            priority: 'Medium',
            status: 'Resolved',
            createdOn: '2026-12-12'

        },
        {
            id: 'INC-1027',
            subject: 'Email access issue',
            category: 'Software',
            priority: 'Critical',
            status: 'In Progress',
            createdOn: '2026-12-17'
        }
    ];

    const filteredTickets = tickets.filter((ticket) => {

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
                const ticketDate = new Date(ticket.createdOn);
                const days = Number(selectedDateRange.split(' ')[1]);

                const differenceInDays =
                    (today - ticketDate) / (1000 * 60 * 60 * 24);

                return differenceInDays >= 0 && differenceInDays <= days;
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

                <button className="create-request-btn">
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
                            <option value="Network">Network</option>
                            <option value="Access">Access</option>
                        </select>

                        <select className="search-optn"
                            value={selectedPriority}
                            onChange={(e) => setSelectedPriority(e.target.value)}
                        >
                            <option value="All Priorities">All Priorities</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                        </select>

                        <select className="search-optn"
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                        >
                            <option value="All Statuses">All Statuses</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                        </select>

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
                                    <th>Last Updated</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredTickets.map((ticket) => (
                                    <tr key={ticket.id}>
                                        <td>{ticket.id}</td>
                                        <td>{ticket.subject}</td>
                                        <td>{ticket.category}</td>
                                        <td>{ticket.priority}</td>
                                        <td>{ticket.status}</td>
                                        <td>{ticket.createdOn}</td>
                                        <td>{ticket.createdOn}</td>
                                        <td>View</td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                    <div className="tickets-pagination">
                        <span>Showing 1 – 3 of 3 tickets</span>

                        <div className="pagination-controls">
                            <button
                                className="page-btn"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(currentPage - 1)}
                            >
                                ‹
                            </button>

                            {[1, 2].map((page) => (
                                <button
                                    key={page}
                                    className={`page-btn ${currentPage === page ? 'active' : ''}`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                className="page-btn"
                                disabled={currentPage === 2}
                                onClick={() => setCurrentPage(currentPage + 1)}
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