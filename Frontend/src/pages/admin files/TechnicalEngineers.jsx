import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

import {
    Users,
    UserCheck,
    Ticket,
    Clock,
    Search
} from 'lucide-react';

import { useAdminData } from '../../context/AdminDataContext.jsx';

import './TechnicalEngineers.css';

function TechnicalEngineers() {
    const { t, i18n } = useTranslation();

    const {
        engineers,
        setEngineers,
        tickets,
        assignmentHistory
    } = useAdminData();

    const [searchTerm, setSearchTerm] = useState('');
    const [availabilityFilter, setAvailabilityFilter] = useState('All Availability');
    const [specializationFilter, setSpecializationFilter] = useState('All Specializations');
    const [selectedEngineer, setSelectedEngineer] = useState(null);
    const [backendAssignmentHistory, setBackendAssignmentHistory] = useState([]);

    useEffect(() => {
        const fetchAssignmentHistory = async () => {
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

                const allAssignments = response.data.tickets.flatMap(
                    (ticket) =>
                        (ticket.assignments || []).map((assignment) => ({
                            id: assignment.id,
                            ticketId: ticket.id,
                            engineer: assignment.engineer?.name || '',
                            assignedAt: assignment.assignedAt,
                            assignmentStatus: assignment.status,
                            reassignedTo: ''
                        }))
                );

                setBackendAssignmentHistory(allAssignments);
            } catch (error) {
                console.error(
                    'Unable to fetch assignment history:',
                    error.response?.data?.message || error.message
                );
            }
        };

        fetchAssignmentHistory();
    }, []);

    // Get assigned ticket count
    const getAssignedTicketCount = (engineerName) => {
        return tickets.filter(
            (ticket) => ticket.engineer === engineerName
        ).length;
    };

    // Translate availability
    const getAvailabilityLabel = (value) => {
        const keys = {
            Available: 'admin.engineersPage.available',
            'On Leave': 'admin.engineersPage.onLeave'
        };

        return t(keys[value] || value, { defaultValue: value });
    };

    // Translate specialization
    const getSpecializationLabel = (value) => {
        const keys = {
            Hardware: 'common.hardware',
            Software: 'common.software',
            Others: 'common.others'
        };

        return t(keys[value] || value, { defaultValue: value });
    };

    // Translate SLA status
    const getSlaStatusLabel = (value) => {
        const keys = {
            'Not Calculated': 'admin.engineersPage.notCalculated',
            Met: 'admin.engineersPage.met',
            Breached: 'admin.engineersPage.breached',
            Active: 'admin.engineersPage.active'
        };

        return t(keys[value] || value, { defaultValue: value });
    };

    // Translate priority
    const getPriorityLabel = (value) => {
        const keys = {
            Low: 'common.low',
            Medium: 'common.medium',
            High: 'common.high',
            Critical: 'common.critical'
        };

        return t(keys[value] || value, { defaultValue: value });
    };

    // Translate ticket status
    const getTicketStatusLabel = (value) => {
        const keys = {
            Open: 'common.open',
            'In Progress': 'common.inProgress',
            Resolved: 'common.resolved',
            Closed: 'common.closed',
            Pending: 'common.pending'
        };

        return t(keys[value] || value, { defaultValue: value });
    };

    // Translate assignment status
    const getAssignmentStatusLabel = (value) => {
        const keys = {
            Assigned: 'admin.engineersPage.assigned',
            Reassigned: 'admin.engineersPage.reassigned',
            Unassigned: 'admin.engineersPage.unassigned'
        };

        return t(keys[value] || value, { defaultValue: value });
    };

    // Format dates according to selected language
    const formatHistoryDate = (date) => {
        return date
            ? new Date(date).toLocaleString(
                i18n.language === 'hi' ? 'hi-IN' : 'en-IN'
            )
            : t('admin.engineersPage.historicalDateUnavailable');
    };

    // SLA durations in hours
    const slaDurations = {
        Critical: 4,
        Medium: 12,
        Low: 24
    };

    // Calculate ticket SLA status
    const getTicketSlaStatus = (ticket) => {
        if (!ticket.createdAt || !slaDurations[ticket.priority]) {
            return 'Not Calculated';
        }

        const deadline = new Date(ticket.createdAt);

        deadline.setHours(
            deadline.getHours() + slaDurations[ticket.priority]
        );

        // Resolved and Closed tickets use their resolution timestamp
        if (ticket.status === 'Resolved' || ticket.status === 'Closed') {
            if (!ticket.resolvedAt) {
                return 'Not Calculated';
            }

            return new Date(ticket.resolvedAt) <= deadline
                ? 'Met'
                : 'Breached';
        }

        return new Date() > deadline ? 'Breached' : 'Active';
    };

    // Change engineer availability

    const handleAvailabilityChange = async () => {
        try {
            const newAvailability =
                selectedEngineer.availability === 'Available'
                    ? 'On Leave'
                    : 'Available';

            const token = localStorage.getItem('authToken');

            if (!token) {
                alert('Authentication token not found. Please log in again.');
                return;
            }

            const response = await axios.patch(
                `http://localhost:3000/api/users/engineers/${selectedEngineer.id}/availability`,
                {
                    availability: newAvailability
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                const updatedEngineer = {
                    ...selectedEngineer,
                    availability: response.data.availability
                };

                setEngineers((prevEngineers) =>
                    prevEngineers.map((engineer) =>
                        engineer.id === selectedEngineer.id
                            ? updatedEngineer
                            : engineer
                    )
                );

                setSelectedEngineer(updatedEngineer);
            }

        } catch (error) {
            console.error(
                'Availability update failed:',
                error.response?.data?.message || error.message
            );

            alert(
                error.response?.data?.message ||
                'Unable to update engineer availability.'
            );
        }
    };

    // Filter engineers
    const filteredEngineers = engineers.filter((engineer) => {
        const matchesSearch =
            engineer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            engineer.eid.toLowerCase().includes(searchTerm.toLowerCase()) ||
            engineer.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesAvailability =
            availabilityFilter === 'All Availability' ||
            engineer.availability === availabilityFilter;

        const matchesSpecialization =
            specializationFilter === 'All Specializations' ||
            (
                specializationFilter === 'Others'
                    ? !['Hardware', 'Software'].includes(engineer.specialization)
                    : engineer.specialization === specializationFilter
            );

        return matchesSearch && matchesAvailability && matchesSpecialization;
    });

    if (selectedEngineer) {
        console.log(
            "Engineer assignment records:",
            assignmentHistory.filter(
                (record) => record.engineer === selectedEngineer.name
            )
        );

        console.log(
            "Loaded ticket IDs:",
            tickets.map((ticket) => ticket.id)
        );
    }

    return (
        <div className="admin-engineers-page">

            {/* Heading */}
            <div className="engineers-heading">
                <h1>{t('admin.engineersPage.title')}</h1>

                <p>
                    {t('admin.engineersPage.subtitle')}
                </p>
            </div>

            {/* Statistics */}
            <div className="engineers-stats">

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon green">
                        <Users />
                    </div>

                    <div>
                        <p>{t('admin.engineersPage.totalEngineers')}</p>
                        <h2>{engineers.length}</h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon blue">
                        <UserCheck />
                    </div>

                    <div>
                        <p>{t('admin.engineersPage.availableEngineers')}</p>

                        <h2>
                            {
                                engineers.filter(
                                    (engineer) => engineer.availability === 'Available'
                                ).length
                            }
                        </h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon orange">
                        <Ticket />
                    </div>

                    <div>
                        <p>{t('admin.engineersPage.assignedTickets')}</p>

                        <h2>
                            {tickets.filter((ticket) => ticket.engineer).length}
                        </h2>
                    </div>
                </div>

                <div className="engineer-stat-card">
                    <div className="engineer-stat-icon purple">
                        <Clock />
                    </div>

                    <div>
                        <p>{t('admin.engineersPage.engineersOnLeave')}</p>

                        <h2>
                            {
                                engineers.filter(
                                    (engineer) => engineer.availability === 'On Leave'
                                ).length
                            }
                        </h2>
                    </div>
                </div>

            </div>

            {/* Filters */}
            <div className="engineers-filters">

                <div className="engineer-search-box">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder={t('admin.engineersPage.searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <select
                    value={availabilityFilter}
                    onChange={(e) => setAvailabilityFilter(e.target.value)}
                >
                    <option value="All Availability">
                        {t('admin.engineersPage.allAvailability')}
                    </option>

                    <option value="Available">
                        {t('admin.engineersPage.available')}
                    </option>

                    <option value="On Leave">
                        {t('admin.engineersPage.onLeave')}
                    </option>
                </select>

                <select
                    value={specializationFilter}
                    onChange={(e) => setSpecializationFilter(e.target.value)}
                >
                    <option value="All Specializations">
                        {t('admin.engineersPage.allSpecializations')}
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

            </div>

            {/* Engineers Table */}
            <div className="engineers-table-card">

                <div className="engineers-table-header">
                    <h2>{t('admin.engineersPage.allEngineers')}</h2>

                    <span>
                        {t('admin.engineersPage.showingEngineers', {
                            count: filteredEngineers.length
                        })}
                    </span>
                </div>

                <div className="engineers-table-wrapper">

                    <table className="engineers-table">

                        <thead>
                            <tr>
                                <th>{t('admin.engineersPage.engineerId')}</th>
                                <th>{t('admin.engineersPage.engineerName')}</th>
                                <th>{t('admin.engineersPage.employeeId')}</th>
                                <th>{t('admin.engineersPage.department')}</th>
                                <th>{t('admin.engineersPage.specialization')}</th>
                                <th>{t('admin.engineersPage.assignedTickets')}</th>
                                <th>{t('admin.engineersPage.availability')}</th>
                                <th>{t('admin.engineersPage.view')}</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEngineers.length > 0 ? (
                                filteredEngineers.map((engineer) => (
                                    <tr key={engineer.id}>

                                        <td>ENG-{engineer.eid}</td>

                                        <td className="engineer-name-cell">
                                            {engineer.name}
                                        </td>

                                        <td>{engineer.eid}</td>

                                        <td>{engineer.department}</td>

                                        <td>
                                            {getSpecializationLabel(engineer.specialization)}
                                        </td>

                                        <td>
                                            {getAssignedTicketCount(engineer.name)}
                                        </td>

                                        <td>
                                            <span
                                                className={`availability-badge ${engineer.availability === 'Available'
                                                    ? 'available'
                                                    : 'on-leave'
                                                    }`}
                                            >
                                                {getAvailabilityLabel(engineer.availability)}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-engineer-btn"
                                                onClick={() => setSelectedEngineer(engineer)}
                                            >
                                                {t('admin.engineersPage.view')}
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="no-engineers">
                                        {t('admin.engineersPage.noEngineersFound')}
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

            </div>

            {/* Engineer Details Modal */}
            {selectedEngineer && (
                <div className="engineer-modal-overlay">

                    <div className="engineer-modal">

                        <div className="engineer-modal-header">

                            <div>
                                <h2>
                                    {t('admin.engineersPage.engineerDetails')}
                                </h2>

                                <p>
                                    {t('admin.engineersPage.detailsSubtitle')}
                                </p>
                            </div>

                            <button
                                className="close-engineer-modal"
                                onClick={() => setSelectedEngineer(null)}
                            >
                                ×
                            </button>

                        </div>

                        <div className="engineer-modal-details">

                            <div>
                                <span>{t('admin.engineersPage.fullName')}</span>
                                <strong>{selectedEngineer.name}</strong>
                            </div>

                            <div>
                                <span>{t('admin.engineersPage.engineerId')}</span>
                                <strong>ENG-{selectedEngineer.eid}</strong>
                            </div>

                            <div>
                                <span>{t('admin.engineersPage.employeeId')}</span>
                                <strong>{selectedEngineer.eid}</strong>
                            </div>

                            <div>
                                <span>{t('admin.engineersPage.emailAddress')}</span>
                                <strong>{selectedEngineer.email}</strong>
                            </div>

                            <div>
                                <span>{t('admin.engineersPage.department')}</span>
                                <strong>{selectedEngineer.department}</strong>
                            </div>

                            <div>
                                <span>{t('admin.engineersPage.specialization')}</span>
                                <strong>
                                    {getSpecializationLabel(selectedEngineer.specialization)}
                                </strong>
                            </div>

                            <div>
                                <span>{t('admin.engineersPage.assignedTickets')}</span>
                                <strong>
                                    {getAssignedTicketCount(selectedEngineer.name)}
                                </strong>
                            </div>

                            <div>
                                <span>{t('admin.engineersPage.availability')}</span>
                                <strong>
                                    {getAvailabilityLabel(selectedEngineer.availability)}
                                </strong>
                            </div>

                            <div className="engineer-availability-control">

                                <button
                                    className={
                                        selectedEngineer.availability === 'Available'
                                            ? 'mark-leave-btn'
                                            : 'mark-available-btn'
                                    }
                                    onClick={handleAvailabilityChange}
                                >
                                    {selectedEngineer.availability === 'Available'
                                        ? t('admin.engineersPage.markOnLeave')
                                        : t('admin.engineersPage.markAvailable')}
                                </button>

                            </div>

                        </div>

                        {/* Ticket Assignment History */}
                        <div className="engineer-ticket-history">

                            <div className="engineer-history-header">

                                <h3>
                                    {t('admin.engineersPage.assignmentHistory')}
                                </h3>

                                <span>
                                    {
                                        backendAssignmentHistory.filter(
                                            (record) =>
                                                record.engineer === selectedEngineer.name
                                        ).length
                                    }{' '}
                                    {t('admin.engineersPage.assignments')}
                                </span>

                            </div>

                            <div className="engineer-history-table-wrapper">

                                <table className="engineer-history-table">

                                    <thead>
                                        <tr>
                                            <th>{t('admin.engineersPage.ticketId')}</th>
                                            <th>{t('admin.engineersPage.subject')}</th>
                                            <th>{t('admin.engineersPage.priority')}</th>
                                            <th>{t('admin.engineersPage.assignmentDate')}</th>
                                            <th>{t('admin.engineersPage.assignmentStatus')}</th>
                                            <th>{t('admin.engineersPage.reassignedTo')}</th>
                                            <th>{t('admin.engineersPage.ticketStatus')}</th>
                                            <th>{t('admin.engineersPage.slaTime')}</th>
                                            <th>{t('admin.engineersPage.closedOn')}</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {backendAssignmentHistory
                                            .filter(
                                                (record) =>
                                                    record.engineer === selectedEngineer.name
                                            )
                                            .map((record) => {

                                                const ticket = tickets.find(
                                                    (ticket) => ticket.id === record.ticketId
                                                );

                                                if (!ticket) return null;

                                                return (
                                                    <tr key={record.id}>

                                                        <td>{ticket.ticketNumber}</td>

                                                        <td>{ticket.subject}</td>

                                                        <td>
                                                            {getPriorityLabel(ticket.priority)}
                                                        </td>

                                                        <td>
                                                            {formatHistoryDate(record.assignedAt)}
                                                        </td>

                                                        <td>
                                                            {getAssignmentStatusLabel(record.assignmentStatus)}
                                                        </td>

                                                        <td>
                                                            {record.reassignedTo || '-'}
                                                        </td>

                                                        <td>
                                                            {getTicketStatusLabel(ticket.status)}
                                                        </td>

                                                        <td>
                                                            {getSlaStatusLabel(
                                                                getTicketSlaStatus(ticket)
                                                            )}
                                                        </td>

                                                        <td>
                                                            {ticket.closedAt
                                                                ? formatHistoryDate(ticket.closedAt)
                                                                : '-'}
                                                        </td>

                                                    </tr>
                                                );
                                            })}

                                        {backendAssignmentHistory.filter(
                                            (record) =>
                                                record.engineer === selectedEngineer.name
                                        ).length === 0 && (
                                                <tr>
                                                    <td colSpan="9" className="no-engineer-tickets">
                                                        {t('admin.engineersPage.noAssignmentHistory')}
                                                    </td>
                                                </tr>
                                            )}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default TechnicalEngineers;