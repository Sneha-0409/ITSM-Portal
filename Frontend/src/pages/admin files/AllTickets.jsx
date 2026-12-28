
// import './AllTickets.css';
// import { useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import { useAdminData } from '../../context/AdminDataContext.jsx';
// import { useTranslation } from 'react-i18next';

// import {
//     Ticket,
//     Clock,
//     RefreshCw,
//     CheckCircle,
//     AlertCircle
// } from 'lucide-react';

// function AllTickets() {
//     const location = useLocation();
//     const { t, i18n } = useTranslation();

//     const {
//         engineers,
//         tickets,
//         assignTicket,
//         unassignTicket,
//         addInternalRemark
//     } = useAdminData();

//     const totalTickets = tickets.length;

//     const openTickets = tickets.filter(
//         (ticket) => ticket.status === 'Open'
//     ).length;

//     const inProgressTickets = tickets.filter(
//         (ticket) => ticket.status === 'In Progress'
//     ).length;

//     const resolvedTickets = tickets.filter(
//         (ticket) => ticket.status === 'Resolved'
//     ).length;

//     const awaitingConfirmationTickets = tickets.filter(
//         (ticket) => ticket.status === 'Awaiting Confirmation'
//     ).length;

//     const reopenedTickets = tickets.filter(
//         (ticket) => ticket.status === 'Reopened'
//     ).length;

//     const closedTickets = tickets.filter(
//         (ticket) => ticket.status === 'Closed'
//     ).length;

//     const onHoldTickets = tickets.filter(
//         (ticket) => ticket.status === 'On Hold'
//     ).length;

//     const [searchTerm, setSearchTerm] = useState('');

//     const [statusFilter, setStatusFilter] = useState(
//         location.state?.statusFilter || 'All Status'
//     );

//     const [priorityFilter, setPriorityFilter] = useState('All Priorities');
//     const [categoryFilter, setCategoryFilter] = useState('All Categories');
//     const [selectedTicket, setSelectedTicket] = useState(null);
//     const [selectedEngineer, setSelectedEngineer] = useState('');
//     const [internalRemark, setInternalRemark] = useState('');
//     const [remarkError, setRemarkError] = useState('');

//     const formatAssignmentDate = (date) => {
//         if (!date) {
//             return t('admin.allTicketsPage.historicalDateUnavailable');
//         }

//         const parsedDate = new Date(date);

//         if (Number.isNaN(parsedDate.getTime())) {
//             return t('admin.allTicketsPage.dateUnavailable');
//         }

//         return parsedDate.toLocaleString(
//             i18n.resolvedLanguage === 'hi' ? 'hi-IN' : 'en-IN',
//             {
//                 day: '2-digit',
//                 month: 'short',
//                 year: 'numeric',
//                 hour: '2-digit',
//                 minute: '2-digit',
//                 hour12: true
//             }
//         );
//     };

//     const getStatusLabel = (status) => {
//         const statusKeys = {
//             'Open': 'common.open',
//             'In Progress': 'common.inProgress',
//             'Awaiting Confirmation': 'common.awaitingConfirmation',
//             'Reopened': 'admin.allTicketsPage.reopened',
//             'Resolved': 'common.resolved',
//             'Closed': 'common.closed',
//             'On Hold': 'common.onHold'
//         };

//         return t(statusKeys[status] || status, {
//             defaultValue: status
//         });
//     };

//     const getPriorityLabel = (priority) => {
//         const priorityKeys = {
//             'Low': 'common.low',
//             'Medium': 'common.medium',
//             'High': 'common.high',
//             'Critical': 'common.critical'
//         };

//         return t(priorityKeys[priority] || priority, {
//             defaultValue: priority
//         });
//     };

//     const getCategoryLabel = (category) => {
//         const categoryKeys = {
//             'Hardware': 'common.hardware',
//             'Software': 'common.software',
//             'Others': 'common.others'
//         };

//         return t(categoryKeys[category] || category, {
//             defaultValue: category
//         });
//     };

//     const filteredTickets = tickets.filter((ticket) => {
//         const matchesSearch =
//             ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             ticket.subject.toLowerCase().includes(searchTerm.toLowerCase());

//         const matchesStatus =
//             statusFilter === 'All Status' ||
//             ticket.status === statusFilter;

//         const matchesPriority =
//             priorityFilter === 'All Priorities' ||
//             ticket.priority === priorityFilter;

//         const matchesCategory =
//             categoryFilter === 'All Categories' ||
//             ticket.category === categoryFilter;

//         return (
//             matchesSearch &&
//             matchesStatus &&
//             matchesPriority &&
//             matchesCategory
//         );
//     });

//     const handleReassign = () => {
//         if (!selectedTicket) return;
//         if (selectedTicket.status === 'Cancelled') return;

//         const previousEngineer = selectedTicket.engineer || '';
//         const newEngineer = selectedEngineer;

//         if (previousEngineer === newEngineer) return;

//         let success;

//         if (newEngineer) {
//             success = assignTicket(selectedTicket.id, newEngineer);
//         } else {
//             success = unassignTicket(selectedTicket.id);
//         }

//         if (!success) {
//             alert(t('admin.allTicketsPage.assignmentError'));
//             return;
//         }

//         setSelectedTicket(null);

//         if (newEngineer) {
//             alert(t('admin.allTicketsPage.assignmentSuccess'));
//         } else {
//             alert(t('admin.allTicketsPage.unassignmentSuccess'));
//         }
//     };

//     const handleAddInternalRemark = () => {
//         if (!internalRemark.trim()) {
//             setRemarkError('Please enter a remark.');
//             return;
//         }

//         let currentUser;

//         try {
//             currentUser = JSON.parse(
//                 localStorage.getItem('currentUser') || 'null'
//             );
//         } catch (error) {
//             currentUser = null;
//         }

//         if (!currentUser?.name || currentUser.role !== 'Admin') {
//             setRemarkError('Unable to identify the logged-in Admin.');
//             return;
//         }

//         const success = addInternalRemark(
//             selectedTicket.id,
//             currentUser.name,
//             internalRemark
//         );

//         if (!success) {
//             setRemarkError('Unable to save the remark. Please try again.');
//             return;
//         }

//         setInternalRemark('');
//         setRemarkError('');
//     };

//     return (
//         <div className="admin-all-tickets-page">

//             <h1>{t('admin.allTicketsPage.title')}</h1>
//             <p>{t('admin.allTicketsPage.subtitle')}</p>

//             <div className="all-tickets-stats">

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon total">
//                         <Ticket size={25} />
//                     </div>
//                     <div>
//                         <p>{t('admin.allTicketsPage.totalTickets')}</p>
//                         <h2>{totalTickets}</h2>
//                     </div>
//                 </div>

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon open">
//                         <Clock size={25} />
//                     </div>
//                     <div>
//                         <p>{t('common.open')}</p>
//                         <h2>{openTickets}</h2>
//                     </div>
//                 </div>

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon progress">
//                         <RefreshCw size={25} />
//                     </div>
//                     <div>
//                         <p>{t('common.inProgress')}</p>
//                         <h2>{inProgressTickets}</h2>
//                     </div>
//                 </div>

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon resolved">
//                         <CheckCircle size={25} />
//                     </div>
//                     <div>
//                         <p>{t('common.resolved')}</p>
//                         <h2>{resolvedTickets}</h2>
//                     </div>
//                 </div>

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon pending">
//                         <Clock size={25} />
//                     </div>
//                     <div>
//                         <p>{t('common.awaitingConfirmation')}</p>
//                         <h2>{awaitingConfirmationTickets}</h2>
//                     </div>
//                 </div>

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon open">
//                         <RefreshCw size={25} />
//                     </div>
//                     <div>
//                         <p>{t('admin.allTicketsPage.reopened')}</p>
//                         <h2>{reopenedTickets}</h2>
//                     </div>
//                 </div>

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon resolved">
//                         <CheckCircle size={25} />
//                     </div>
//                     <div>
//                         <p>{t('common.closed')}</p>
//                         <h2>{closedTickets}</h2>
//                     </div>
//                 </div>

//                 <div className="all-tickets-stat-card">
//                     <div className="all-tickets-stat-icon pending">
//                         <AlertCircle size={25} />
//                     </div>
//                     <div>
//                         <p>{t('common.onHold')}</p>
//                         <h2>{onHoldTickets}</h2>
//                     </div>
//                 </div>

//             </div>

//             <div className="all-tickets-filters">

//                 <div className="ticket-search">
//                     <input
//                         type="text"
//                         placeholder={t('admin.allTicketsPage.searchPlaceholder')}
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                 </div>

//                 <select
//                     value={statusFilter}
//                     onChange={(e) => setStatusFilter(e.target.value)}
//                 >
//                     <option value="All Status">
//                         {t('admin.allTicketsPage.allStatus')}
//                     </option>
//                     <option value="Open">{getStatusLabel('Open')}</option>
//                     <option value="In Progress">{getStatusLabel('In Progress')}</option>
//                     <option value="Awaiting Confirmation">
//                         {getStatusLabel('Awaiting Confirmation')}
//                     </option>
//                     <option value="Reopened">{getStatusLabel('Reopened')}</option>
//                     <option value="Resolved">{getStatusLabel('Resolved')}</option>
//                     <option value="Closed">{getStatusLabel('Closed')}</option>
//                     <option value="On Hold">{getStatusLabel('On Hold')}</option>
//                 </select>

//                 <select
//                     value={priorityFilter}
//                     onChange={(e) => setPriorityFilter(e.target.value)}
//                 >
//                     <option value="All Priorities">
//                         {t('admin.allTicketsPage.allPriorities')}
//                     </option>
//                     <option value="Low">{getPriorityLabel('Low')}</option>
//                     <option value="Medium">{getPriorityLabel('Medium')}</option>
//                     <option value="High">{getPriorityLabel('High')}</option>
//                     <option value="Critical">{getPriorityLabel('Critical')}</option>
//                 </select>

//                 <select
//                     value={categoryFilter}
//                     onChange={(e) => setCategoryFilter(e.target.value)}
//                 >
//                     <option value="All Categories">
//                         {t('admin.allTicketsPage.allCategories')}
//                     </option>
//                     <option value="Hardware">{getCategoryLabel('Hardware')}</option>
//                     <option value="Software">{getCategoryLabel('Software')}</option>
//                     <option value="Others">{getCategoryLabel('Others')}</option>
//                 </select>

//             </div>

//             <div className="admin-all-tickets-table-card">

//                 <div className="all-tickets-table-header">
//                     <h2>{t('admin.allTicketsPage.title')}</h2>

//                     <span>
//                         {t('admin.allTicketsPage.showingTickets', {
//                             count: filteredTickets.length
//                         })}
//                     </span>
//                 </div>

//                 <div className="all-tickets-table-container">
//                     <table className="all-tickets-table">

//                         <thead>
//                             <tr>
//                                 <th>{t('admin.allTicketsPage.ticketId')}</th>
//                                 <th>{t('admin.allTicketsPage.subject')}</th>
//                                 <th>{t('common.category')}</th>
//                                 <th>{t('common.priority')}</th>
//                                 <th>{t('common.status')}</th>
//                                 <th>{t('admin.allTicketsPage.assignedEngineer')}</th>
//                                 <th>{t('admin.allTicketsPage.createdOn')}</th>
//                                 <th>{t('admin.allTicketsPage.assignedOn')}</th>
//                                 <th>{t('common.actions')}</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {filteredTickets.map((ticket) => (
//                                 <tr key={ticket.id}>
//                                     <td>{ticket.id}</td>
//                                     <td>{ticket.subject}</td>
//                                     <td>{getCategoryLabel(ticket.category)}</td>

//                                     <td>
//                                         <span className={`priority-${ticket.priority.toLowerCase()}`}>
//                                             {getPriorityLabel(ticket.priority)}
//                                         </span>
//                                     </td>

//                                     <td>
//                                         <span className={
//                                             ticket.status === 'Open'
//                                                 ? 'status-open'
//                                                 : ticket.status === 'Resolved'
//                                                     ? 'status-resolved'
//                                                     : ticket.status === 'In Progress'
//                                                         ? 'status-progress'
//                                                         : ticket.status === 'On Hold'
//                                                             ? 'status-on-hold'
//                                                             : ticket.status === 'Reopened'
//                                                                 ? 'status-reopened'
//                                                                 : ticket.status === 'Awaiting Confirmation'
//                                                                     ? 'status-awaiting-confirmation'
//                                                                     : ticket.status === 'Closed'
//                                                                         ? 'status-closed'
//                                                                         : ''
//                                         }>
//                                             {getStatusLabel(ticket.status)}
//                                         </span>
//                                     </td>

//                                     <td>
//                                         {ticket.engineer || t('admin.allTicketsPage.unassigned')}
//                                     </td>

//                                     <td>{ticket.createdOn}</td>
//                                     <td>{formatAssignmentDate(ticket.assignedAt)}</td>

//                                     <td>
//                                         <button
//                                             className="ticket-view-btn"
//                                             onClick={() => {
//                                                 setSelectedTicket(ticket);
//                                                 setSelectedEngineer(ticket.engineer || '');
//                                             }}
//                                         >
//                                             {t('common.view')}
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}

//                             {filteredTickets.length === 0 && (
//                                 <tr>
//                                     <td colSpan="9" className="no-tickets">
//                                         {t('admin.allTicketsPage.noTicketsFound')}
//                                     </td>
//                                 </tr>
//                             )}
//                         </tbody>

//                     </table>
//                 </div>

//             </div>

//             {selectedTicket && (
//                 <div className="ticket-details-overlay">
//                     <div className="ticket-details-panel">

//                         <div className="ticket-details-header">
//                             <h2>{t('admin.allTicketsPage.ticketDetails')}</h2>

//                             <button
//                                 className="close-details-btn"
//                                 onClick={() => setSelectedTicket(null)}
//                             >
//                                 ×
//                             </button>
//                         </div>

//                         <p>
//                             <strong>{t('admin.allTicketsPage.ticketId')}:</strong>{' '}
//                             {selectedTicket.id}
//                         </p>

//                         <p>
//                             <strong>{t('admin.allTicketsPage.subject')}:</strong>{' '}
//                             {selectedTicket.subject}
//                         </p>

//                         <p>
//                             <strong>{t('common.category')}:</strong>{' '}
//                             {getCategoryLabel(selectedTicket.category)}
//                         </p>

//                         <p>
//                             <strong>{t('common.priority')}:</strong>{' '}
//                             {getPriorityLabel(selectedTicket.priority)}
//                         </p>

//                         <p>
//                             <strong>{t('common.status')}:</strong>{' '}
//                             {getStatusLabel(selectedTicket.status)}
//                         </p>

//                         <p>
//                             <strong>{t('admin.allTicketsPage.assignedEngineer')}:</strong>{' '}
//                             {selectedTicket.engineer || t('admin.allTicketsPage.unassigned')}
//                         </p>

//                         <p>
//                             <strong>{t('admin.allTicketsPage.assignedOn')}:</strong>{' '}
//                             {selectedTicket.engineer
//                                 ? formatAssignmentDate(selectedTicket.assignedAt)
//                                 : t('admin.allTicketsPage.notAssigned')}
//                         </p>

//                         {selectedTicket.status !== 'Cancelled' && (
//                             <>
//                                 <div className="assign-engineer-section">
//                                     <label htmlFor="engineer">
//                                         {selectedTicket.engineer
//                                             ? t('admin.allTicketsPage.reassignEngineer')
//                                             : t('admin.allTicketsPage.assignEngineer')}
//                                     </label>

//                                     <select
//                                         id="engineer"
//                                         value={selectedEngineer}
//                                         onChange={(e) => setSelectedEngineer(e.target.value)}
//                                     >
//                                         <option value="">
//                                             {t('admin.allTicketsPage.selectEngineer')}
//                                         </option>

//                                         {engineers
//                                             .filter(
//                                                 (engineer) =>
//                                                     engineer.availability === 'Available' ||
//                                                     engineer.name === selectedTicket.engineer
//                                             )
//                                             .map((engineer) => (
//                                                 <option key={engineer.id} value={engineer.name}>
//                                                     {engineer.name}
//                                                 </option>
//                                             ))}
//                                     </select>
//                                 </div>

//                                 <button
//                                     className="reassign-btn"
//                                     onClick={handleReassign}
//                                     disabled={
//                                         selectedEngineer === (selectedTicket.engineer || '')
//                                     }
//                                 >
//                                     {!selectedTicket.engineer
//                                         ? t('admin.allTicketsPage.assignEngineer')
//                                         : selectedEngineer === ''
//                                             ? t('admin.allTicketsPage.unassignTicket')
//                                             : t('admin.allTicketsPage.reassignTicket')}
//                                 </button>
//                             </>
//                         )}

//                         <p>
//                             <strong>{t('admin.allTicketsPage.createdOn')}:</strong>{' '}
//                             {selectedTicket.createdOn}
//                         </p>

//                         <p>
//                             <strong>{t('admin.allTicketsPage.closedOn')}:</strong>
//                             {' '}
//                             {selectedTicket.status === 'Closed' && selectedTicket.closedAt
//                                 ? formatAssignmentDate(selectedTicket.closedAt)
//                                 : '-'}
//                         </p>

//                         <div className="internal-remark-section">
//                             <h3>Internal Admin Remarks</h3>

//                             <p>
//                                 These remarks are visible only to Admins and the assigned
//                                 Technical Engineer.
//                             </p>

//                             <textarea
//                                 value={internalRemark}
//                                 onChange={(event) => {
//                                     setInternalRemark(event.target.value);
//                                     setRemarkError('');
//                                 }}
//                                 placeholder="Enter an internal remark..."
//                                 rows={3}
//                             />

//                             {remarkError && (
//                                 <p className="remark-error">{remarkError}</p>
//                             )}

//                             <button
//                                 type="button"
//                                 onClick={handleAddInternalRemark}
//                                 disabled={!internalRemark.trim()}
//                             >
//                                 Add Remark
//                             </button>

//                             <div className="internal-remark-history">
//                                 <h4>Previous Remarks</h4>

//                                 {selectedTicket.internalRemarks?.length > 0 ? (
//                                     selectedTicket.internalRemarks.map((remark, index) => (
//                                         <div key={index} className="internal-remark-item">
//                                             <p>{remark.description}</p>

//                                             <small>
//                                                 {remark.author} •{' '}
//                                                 {formatAssignmentDate(remark.timestamp)}
//                                             </small>
//                                         </div>
//                                     ))
//                                 ) : (
//                                     <p>No internal remarks added yet.</p>
//                                 )}
//                             </div>
//                         </div>

//                     </div>
//                 </div>
//             )}

//         </div>
//     );
// }

// export default AllTickets;


import './AllTickets.css';

import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdminData } from '../../context/AdminDataContext.jsx';
import { useTranslation } from 'react-i18next';

import {
    Ticket,
    Clock,
    RefreshCw,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

function AllTickets() {
    const location = useLocation();
    const { t, i18n } = useTranslation();

    const {
        engineers,
        tickets,
        assignTicket,
        unassignTicket,
        addInternalRemark,
        editInternalRemark,
        deleteInternalRemark
    } = useAdminData();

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

    const awaitingConfirmationTickets = tickets.filter(
        (ticket) => ticket.status === 'Awaiting Confirmation'
    ).length;

    const reopenedTickets = tickets.filter(
        (ticket) => ticket.status === 'Reopened'
    ).length;

    const closedTickets = tickets.filter(
        (ticket) => ticket.status === 'Closed'
    ).length;

    const onHoldTickets = tickets.filter(
        (ticket) => ticket.status === 'On Hold'
    ).length;

    const [searchTerm, setSearchTerm] = useState('');

    const [statusFilter, setStatusFilter] = useState(
        location.state?.statusFilter || 'All Status'
    );

    const [priorityFilter, setPriorityFilter] = useState('All Priorities');
    const [categoryFilter, setCategoryFilter] = useState('All Categories');
    const [selectedTicket, setSelectedTicket] = useState(null);
    useEffect(() => {
        if (!selectedTicket) return;

        const updatedTicket = tickets.find(
            (ticket) => ticket.id === selectedTicket.id
        );

        if (updatedTicket) {
            setSelectedTicket(updatedTicket);
        }
    }, [tickets]);
    const [selectedEngineer, setSelectedEngineer] = useState('');

    const [internalRemark, setInternalRemark] = useState('');
    const [remarkError, setRemarkError] = useState('');
    const [editingRemarkTimestamp, setEditingRemarkTimestamp] = useState(null);
    const [editedRemarkText, setEditedRemarkText] = useState('');

    const formatAssignmentDate = (date) => {
        if (!date) {
            return t('admin.allTicketsPage.historicalDateUnavailable');
        }

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return t('admin.allTicketsPage.dateUnavailable');
        }

        return parsedDate.toLocaleString(
            i18n.resolvedLanguage === 'hi' ? 'hi-IN' : 'en-IN',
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
            'Reopened': 'admin.allTicketsPage.reopened',
            'Resolved': 'common.resolved',
            'Closed': 'common.closed',
            'On Hold': 'common.onHold'
        };

        return t(statusKeys[status] || status, {
            defaultValue: status
        });
    };

    const getPriorityLabel = (priority) => {
        const priorityKeys = {
            'Low': 'common.low',
            'Medium': 'common.medium',
            'High': 'common.high',
            'Critical': 'common.critical'
        };

        return t(priorityKeys[priority] || priority, {
            defaultValue: priority
        });
    };

    const getCategoryLabel = (category) => {
        const categoryKeys = {
            'Hardware': 'common.hardware',
            'Software': 'common.software',
            'Others': 'common.others'
        };

        return t(categoryKeys[category] || category, {
            defaultValue: category
        });
    };

    const filteredTickets = tickets.filter((ticket) => {
        const matchesSearch =
            ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.subject.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === 'All Status' ||
            ticket.status === statusFilter;

        const matchesPriority =
            priorityFilter === 'All Priorities' ||
            ticket.priority === priorityFilter;

        const matchesCategory =
            categoryFilter === 'All Categories' ||
            ticket.category === categoryFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority &&
            matchesCategory
        );
    });

    const handleReassign = () => {
        if (!selectedTicket) return;
        if (selectedTicket.status === 'Cancelled') return;

        const previousEngineer = selectedTicket.engineer || '';
        const newEngineer = selectedEngineer;

        if (previousEngineer === newEngineer) return;

        let success;

        if (newEngineer) {
            success = assignTicket(selectedTicket.id, newEngineer);
        } else {
            success = unassignTicket(selectedTicket.id);
        }

        if (!success) {
            alert(t('admin.allTicketsPage.assignmentError'));
            return;
        }

        setSelectedTicket(null);

        if (newEngineer) {
            alert(t('admin.allTicketsPage.assignmentSuccess'));
        } else {
            alert(t('admin.allTicketsPage.unassignmentSuccess'));
        }
    };

    const handleAddInternalRemark = () => {
        if (!internalRemark.trim()) {
            setRemarkError(t('admin.allTicketsPage.remarkRequired'));
            return;
        }

        let currentUser;

        try {
            currentUser = JSON.parse(
                localStorage.getItem('currentUser') || 'null'
            );
        } catch (error) {
            currentUser = null;
        }

        if (!currentUser?.name || currentUser.role !== 'Admin') {
            setRemarkError(t('admin.allTicketsPage.adminIdentityError'));
            return;
        }

        const success = addInternalRemark(
            selectedTicket.id,
            currentUser.name,
            internalRemark
        );

        if (!success) {
            setRemarkError(t('admin.allTicketsPage.remarkSaveError'));
            return;
        }

        setInternalRemark('');
        setRemarkError('');
    };

    // Start editing an existing remark.
    const handleEditRemark = (remark) => {
        setEditingRemarkTimestamp(remark.timestamp);
        setEditedRemarkText(remark.description);
    };


    // Save the edited remark.
    const handleSaveEditedRemark = () => {
        if (!editedRemarkText.trim()) return;

        const success = editInternalRemark(
            selectedTicket.id,
            editingRemarkTimestamp,
            editedRemarkText
        );

        if (success) {
            setEditingRemarkTimestamp(null);
            setEditedRemarkText('');
        }
    };


    // Cancel editing.
    const handleCancelEditRemark = () => {
        setEditingRemarkTimestamp(null);
        setEditedRemarkText('');
    };


    // Delete a remark after confirmation.
    const handleDeleteRemark = (remarkTimestamp) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this remark?'
        );

        if (!confirmed) return;

        deleteInternalRemark(
            selectedTicket.id,
            remarkTimestamp
        );
    };

    return (
        <div className="admin-all-tickets-page">

            <h1>{t('admin.allTicketsPage.title')}</h1>
            <p>{t('admin.allTicketsPage.subtitle')}</p>

            <div className="all-tickets-stats">

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon total">
                        <Ticket size={25} />
                    </div>
                    <div>
                        <p>{t('admin.allTicketsPage.totalTickets')}</p>
                        <h2>{totalTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon open">
                        <Clock size={25} />
                    </div>
                    <div>
                        <p>{t('common.open')}</p>
                        <h2>{openTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon progress">
                        <RefreshCw size={25} />
                    </div>
                    <div>
                        <p>{t('common.inProgress')}</p>
                        <h2>{inProgressTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon resolved">
                        <CheckCircle size={25} />
                    </div>
                    <div>
                        <p>{t('common.resolved')}</p>
                        <h2>{resolvedTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon pending">
                        <Clock size={25} />
                    </div>
                    <div>
                        <p>{t('common.awaitingConfirmation')}</p>
                        <h2>{awaitingConfirmationTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon open">
                        <RefreshCw size={25} />
                    </div>
                    <div>
                        <p>{t('admin.allTicketsPage.reopened')}</p>
                        <h2>{reopenedTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon resolved">
                        <CheckCircle size={25} />
                    </div>
                    <div>
                        <p>{t('common.closed')}</p>
                        <h2>{closedTickets}</h2>
                    </div>
                </div>

                <div className="all-tickets-stat-card">
                    <div className="all-tickets-stat-icon pending">
                        <AlertCircle size={25} />
                    </div>
                    <div>
                        <p>{t('common.onHold')}</p>
                        <h2>{onHoldTickets}</h2>
                    </div>
                </div>

            </div>

            <div className="all-tickets-filters">

                <div className="ticket-search">
                    <input
                        type="text"
                        placeholder={t('admin.allTicketsPage.searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All Status">
                        {t('admin.allTicketsPage.allStatus')}
                    </option>
                    <option value="Open">{getStatusLabel('Open')}</option>
                    <option value="In Progress">{getStatusLabel('In Progress')}</option>
                    <option value="Awaiting Confirmation">
                        {getStatusLabel('Awaiting Confirmation')}
                    </option>
                    <option value="Reopened">{getStatusLabel('Reopened')}</option>
                    <option value="Resolved">{getStatusLabel('Resolved')}</option>
                    <option value="Closed">{getStatusLabel('Closed')}</option>
                    <option value="On Hold">{getStatusLabel('On Hold')}</option>
                </select>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option value="All Priorities">
                        {t('admin.allTicketsPage.allPriorities')}
                    </option>
                    <option value="Low">{getPriorityLabel('Low')}</option>
                    <option value="Medium">{getPriorityLabel('Medium')}</option>
                    <option value="High">{getPriorityLabel('High')}</option>
                    <option value="Critical">{getPriorityLabel('Critical')}</option>
                </select>

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                >
                    <option value="All Categories">
                        {t('admin.allTicketsPage.allCategories')}
                    </option>
                    <option value="Hardware">{getCategoryLabel('Hardware')}</option>
                    <option value="Software">{getCategoryLabel('Software')}</option>
                    <option value="Others">{getCategoryLabel('Others')}</option>
                </select>

            </div>

            <div className="admin-all-tickets-table-card">

                <div className="all-tickets-table-header">
                    <h2>{t('admin.allTicketsPage.title')}</h2>

                    <span>
                        {t('admin.allTicketsPage.showingTickets', {
                            count: filteredTickets.length
                        })}
                    </span>
                </div>

                <div className="all-tickets-table-container">
                    <table className="all-tickets-table">

                        <thead>
                            <tr>
                                <th>{t('admin.allTicketsPage.ticketId')}</th>
                                <th>{t('admin.allTicketsPage.subject')}</th>
                                <th>{t('common.category')}</th>
                                <th>{t('common.priority')}</th>
                                <th>{t('common.status')}</th>
                                <th>{t('admin.allTicketsPage.assignedEngineer')}</th>
                                <th>{t('admin.allTicketsPage.createdOn')}</th>
                                <th>{t('admin.allTicketsPage.assignedOn')}</th>
                                <th>{t('common.actions')}</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredTickets.map((ticket) => (
                                <tr key={ticket.id}>
                                    <td>{ticket.id}</td>
                                    <td>{ticket.subject}</td>
                                    <td>{getCategoryLabel(ticket.category)}</td>

                                    <td>
                                        <span className={`priority-${ticket.priority.toLowerCase()}`}>
                                            {getPriorityLabel(ticket.priority)}
                                        </span>
                                    </td>

                                    <td>
                                        <span className={
                                            ticket.status === 'Open'
                                                ? 'status-open'
                                                : ticket.status === 'Resolved'
                                                    ? 'status-resolved'
                                                    : ticket.status === 'In Progress'
                                                        ? 'status-progress'
                                                        : ticket.status === 'On Hold'
                                                            ? 'status-on-hold'
                                                            : ticket.status === 'Reopened'
                                                                ? 'status-reopened'
                                                                : ticket.status === 'Awaiting Confirmation'
                                                                    ? 'status-awaiting-confirmation'
                                                                    : ticket.status === 'Closed'
                                                                        ? 'status-closed'
                                                                        : ''
                                        }>
                                            {getStatusLabel(ticket.status)}
                                        </span>
                                    </td>

                                    <td>
                                        {ticket.engineer || t('admin.allTicketsPage.unassigned')}
                                    </td>

                                    <td>{ticket.createdOn}</td>
                                    <td>{formatAssignmentDate(ticket.assignedAt)}</td>

                                    <td>
                                        <button
                                            className="ticket-view-btn"
                                            onClick={() => {
                                                setSelectedTicket(ticket);
                                                setSelectedEngineer(ticket.engineer || '');
                                                setInternalRemark('');
                                                setRemarkError('');
                                            }}
                                        >
                                            {t('common.view')}
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredTickets.length === 0 && (
                                <tr>
                                    <td colSpan="9" className="no-tickets">
                                        {t('admin.allTicketsPage.noTicketsFound')}
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>

            </div>

            {selectedTicket && (
                <div className="ticket-details-overlay">

                    <div className="ticket-details-panel">

                        <div className="ticket-details-header">
                            <h2>{t('admin.allTicketsPage.ticketDetails')}</h2>

                            <button
                                className="close-details-btn"
                                onClick={() => {
                                    setSelectedTicket(null);
                                    setInternalRemark('');
                                    setRemarkError('');
                                }}
                            >
                                ×
                            </button>
                        </div>

                        <p>
                            <strong>{t('admin.allTicketsPage.ticketId')}:</strong>{' '}
                            {selectedTicket.id}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.subject')}:</strong>{' '}
                            {selectedTicket.subject}
                        </p>

                        <p>
                            <strong>{t('common.category')}:</strong>{' '}
                            {getCategoryLabel(selectedTicket.category)}
                        </p>

                        <p>
                            <strong>{t('common.priority')}:</strong>{' '}
                            {getPriorityLabel(selectedTicket.priority)}
                        </p>

                        <p>
                            <strong>{t('common.status')}:</strong>{' '}
                            {getStatusLabel(selectedTicket.status)}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.assignedEngineer')}:</strong>{' '}
                            {selectedTicket.engineer || t('admin.allTicketsPage.unassigned')}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.assignedOn')}:</strong>{' '}
                            {selectedTicket.engineer
                                ? formatAssignmentDate(selectedTicket.assignedAt)
                                : t('admin.allTicketsPage.notAssigned')}
                        </p>

                        {selectedTicket.status !== 'Cancelled' && (
                            <>
                                <div className="assign-engineer-section">

                                    <label htmlFor="engineer">
                                        {selectedTicket.engineer
                                            ? t('admin.allTicketsPage.reassignEngineer')
                                            : t('admin.allTicketsPage.assignEngineer')}
                                    </label>

                                    <select
                                        id="engineer"
                                        value={selectedEngineer}
                                        onChange={(e) => setSelectedEngineer(e.target.value)}
                                    >
                                        <option value="">
                                            {t('admin.allTicketsPage.selectEngineer')}
                                        </option>

                                        {engineers
                                            .filter(
                                                (engineer) =>
                                                    engineer.availability === 'Available' ||
                                                    engineer.name === selectedTicket.engineer
                                            )
                                            .map((engineer) => (
                                                <option key={engineer.id} value={engineer.name}>
                                                    {engineer.name}
                                                </option>
                                            ))}
                                    </select>

                                </div>

                                <button
                                    className="reassign-btn"
                                    onClick={handleReassign}
                                    disabled={
                                        selectedEngineer === (selectedTicket.engineer || '')
                                    }
                                >
                                    {!selectedTicket.engineer
                                        ? t('admin.allTicketsPage.assignEngineer')
                                        : selectedEngineer === ''
                                            ? t('admin.allTicketsPage.unassignTicket')
                                            : t('admin.allTicketsPage.reassignTicket')}
                                </button>
                            </>
                        )}

                        <p>
                            <strong>{t('admin.allTicketsPage.createdOn')}:</strong>{' '}
                            {selectedTicket.createdOn}
                        </p>

                        <p>
                            <strong>{t('admin.allTicketsPage.closedOn')}:</strong>{' '}
                            {selectedTicket.status === 'Closed' && selectedTicket.closedAt
                                ? formatAssignmentDate(selectedTicket.closedAt)
                                : '-'}
                        </p>

                        <div className="internal-remark-section">

                            <h3>
                                {t('admin.allTicketsPage.internalRemarksTitle')}
                            </h3>

                            <textarea
                                value={internalRemark}
                                onChange={(event) => {
                                    setInternalRemark(event.target.value);
                                    setRemarkError('');
                                }}
                                placeholder={t('admin.allTicketsPage.internalRemarkPlaceholder')}
                                rows={3}
                            />

                            {remarkError && (
                                <p className="remark-error">
                                    {remarkError}
                                </p>
                            )}

                            <button
                                type="button"
                                onClick={handleAddInternalRemark}
                                disabled={!internalRemark.trim()}
                            >
                                {t('admin.allTicketsPage.addInternalRemark')}
                            </button>

                            <div className="internal-remark-history">

                                <h4>
                                    {t('admin.allTicketsPage.previousRemarks')}
                                </h4>

                                {selectedTicket.internalRemarks?.length > 0 ? (
                                    selectedTicket.internalRemarks.map((remark, index) => (
                                        <div key={remark.timestamp || index} className="internal-remark-item">

                                            {editingRemarkTimestamp === remark.timestamp ? (
                                                <div className="edit-remark-container">

                                                    <textarea
                                                        value={editedRemarkText}
                                                        onChange={(event) =>
                                                            setEditedRemarkText(event.target.value)
                                                        }
                                                        rows={3}
                                                    />

                                                    <div className="remark-action-buttons">
                                                        <button
                                                            type="button"
                                                            className="save-remark-btn"
                                                            onClick={handleSaveEditedRemark}
                                                            disabled={!editedRemarkText.trim()}
                                                        >
                                                            Save
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="cancel-remark-btn"
                                                            onClick={handleCancelEditRemark}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>

                                                </div>
                                            ) : (
                                                <>
                                                    <p>{remark.description}</p>

                                                    <small>
                                                        {remark.author} •{' '}
                                                        {formatAssignmentDate(remark.timestamp)}
                                                    </small>

                                                    <div className="remark-action-buttons">

                                                        <button
                                                            type="button"
                                                            className="edit-remark-btn"
                                                            onClick={() => handleEditRemark(remark)}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="delete-remark-btn"
                                                            onClick={() =>
                                                                handleDeleteRemark(remark.timestamp)
                                                            }
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>
                                                </>
                                            )}

                                        </div>
                                    ))
                                ) : (
                                    <p>
                                        {t('admin.allTicketsPage.noInternalRemarks')}
                                    </p>
                                )}

                            </div>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AllTickets;


