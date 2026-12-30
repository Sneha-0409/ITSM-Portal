import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './AuditLogs.css';

// const initialAuditLogs = [
//     {
//         id: 'LOG-1001',
//         user: 'Admin',
//         role: 'Admin',
//         action: 'Assigned ticket INC-1025 to Amit Verma',
//         module: 'Tickets',
//         date: '2026-12-22T09:30:00'
//     },
//     {
//         id: 'LOG-1002',
//         user: 'Sneha Sharma',
//         role: 'Employee',
//         action: 'Created ticket INC-1028',
//         module: 'Tickets',
//         date: '2026-12-22T10:15:00'
//     },
//     {
//         id: 'LOG-1003',
//         user: 'Admin',
//         role: 'Admin',
//         action: 'Updated SLA policy',
//         module: 'SLA Management',
//         date: '2026-12-21T14:20:00'
//     },
//     {
//         id: 'LOG-1004',
//         user: 'Admin',
//         role: 'Admin',
//         action: 'Published an announcement',
//         module: 'Announcements',
//         date: '2026-12-20T11:00:00'
//     },
//     {
//         id: 'LOG-1005',
//         user: 'Amit Verma',
//         role: 'Technical Engineer',
//         action: 'Updated ticket INC-1025 status',
//         module: 'Tickets',
//         date: '2026-12-20T15:45:00'
//     },
//     {
//         id: 'LOG-1006',
//         user: 'Admin',
//         role: 'Admin',
//         action: 'Updated Knowledge Base article',
//         module: 'Knowledge Base',
//         date: '2026-12-19T12:30:00'
//     }
// ];

function AuditLogs() {
    const { t, i18n } = useTranslation();

    const [auditLogs, setAuditLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState('All');
    const [selectedModule, setSelectedModule] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const logsPerPage = 10;

    const isHindi = i18n.language?.startsWith('hi');

    useEffect(() => {
        const fetchAuditLogs = async () => {
            try {
                const token = localStorage.getItem('authToken');

                const response = await axios.get(
                    'http://localhost:3000/api/audit-logs',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const formattedLogs = [...response.data.logs]
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .map((log) => {
                        const roleMap = {
                            ADMIN: 'Admin',
                            EMPLOYEE: 'Employee',
                            TECHNICAL_ENGINEER: 'Technical Engineer'
                        };

                        const moduleMap = {
                            TICKET: 'Tickets',
                            SLA: 'SLA Management',
                            ANNOUNCEMENT: 'Announcements',
                            KNOWLEDGE_ARTICLE: 'Knowledge Base'
                        };

                        return {
                            id: `LOG-${log.id.slice(0, 8)}`,
                            user: log.user?.name || 'System',
                            role: roleMap[log.user?.role] || 'Others',
                            action: log.description || log.action,
                            module: moduleMap[log.entity] || 'Others',
                            date: log.createdAt
                        };
                    });

                setAuditLogs(formattedLogs);

            } catch (error) {
                console.error('Unable to fetch audit logs:', error);
                setFetchError('Unable to load audit logs. Please refresh the page.');
            } finally {
                setLoading(false);
            }
        };

        fetchAuditLogs();
    }, []);

    const totalActivities = auditLogs.length;

    const adminActivities = auditLogs.filter(
        (log) => log.role === 'Admin'
    ).length;

    const userActivities = auditLogs.filter(
        (log) => log.role !== 'Admin'
    ).length;

    const filteredLogs = auditLogs.filter((log) => {
        const matchesSearch =
            log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
            log.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRole =
            selectedRole === 'All' || log.role === selectedRole;

        const matchesModule =
            selectedModule === 'All' || log.module === selectedModule;

        return matchesSearch && matchesRole && matchesModule;
    });

    const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

    const startIndex = (currentPage - 1) * logsPerPage;

    const currentLogs = filteredLogs.slice(
        startIndex,
        startIndex + logsPerPage
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedRole, selectedModule]);

    const getRoleLabel = (role) => {
        const roleKeys = {
            Admin: 'admin',
            Employee: 'employee',
            'Technical Engineer': 'technicalEngineer'
        };

        return roleKeys[role]
            ? t(`admin.auditLogsPage.roles.${roleKeys[role]}`)
            : role;
    };

    const getModuleLabel = (module) => {
        const moduleKeys = {
            Tickets: 'tickets',
            'SLA Management': 'slaManagement',
            Announcements: 'announcements',
            'Knowledge Base': 'knowledgeBase',
            Others: 'others'
        };

        return moduleKeys[module]
            ? t(`admin.auditLogsPage.modules.${moduleKeys[module]}`)
            : module;
    };

    const getActionLabel = (action) => {
        if (action.startsWith('Assigned ticket ')) {
            const match = action.match(
                /^Assigned ticket (.+) to (.+)$/
            );

            if (match) {
                return t('admin.auditLogsPage.actions.assignedTicket', {
                    ticketId: match[1],
                    user: match[2]
                });
            }
        }

        if (action.startsWith('Created ticket ')) {
            const ticketId = action.replace('Created ticket ', '');

            return t('admin.auditLogsPage.actions.createdTicket', {
                ticketId
            });
        }

        const actionKeys = {
            'Updated SLA policy': 'updatedSlaPolicy',
            'Published an announcement': 'publishedAnnouncement',
            'Updated Knowledge Base article': 'updatedKnowledgeArticle'
        };

        if (actionKeys[action]) {
            return t(
                `admin.auditLogsPage.actions.${actionKeys[action]}`
            );
        }

        if (action.startsWith('Updated ticket ') && action.endsWith(' status')) {
            const ticketId = action
                .replace('Updated ticket ', '')
                .replace(' status', '');

            return t('admin.auditLogsPage.actions.updatedTicketStatus', {
                ticketId
            });
        }

        return action;
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString(
            isHindi ? 'hi-IN' : 'en-IN'
        );
    };

    return (
        <div className="admin-audit-logs-page">

            <div className="admin-audit-logs-header">
                <div>
                    <h1>{t('admin.auditLogsPage.title')}</h1>
                    <p>
                        {t('admin.auditLogsPage.subtitle')}
                    </p>
                </div>
            </div>

            <div className="audit-summary-cards">

                <div className="audit-summary-card">
                    <p>{t('admin.auditLogsPage.totalActivities')}</p>
                    <h2>{totalActivities}</h2>
                </div>

                <div className="audit-summary-card">
                    <p>{t('admin.auditLogsPage.adminActivities')}</p>
                    <h2>{adminActivities}</h2>
                </div>

                <div className="audit-summary-card">
                    <p>{t('admin.auditLogsPage.userActivities')}</p>
                    <h2>{userActivities}</h2>
                </div>

            </div>

            <div className="audit-logs-section">

                <div className="audit-logs-section-header">
                    <div>
                        <h2>{t('admin.auditLogsPage.allActivities')}</h2>
                        <p>
                            {t('admin.auditLogsPage.activitiesDescription')}
                        </p>
                    </div>
                </div>

                <div className="audit-logs-controls">

                    <input
                        type="text"
                        placeholder={t('admin.auditLogsPage.searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                    >
                        <option value="All">
                            {t('admin.auditLogsPage.allRoles')}
                        </option>
                        <option value="Admin">Admin</option>
                        <option value="Employee">Employee</option>
                        <option value="Technical Engineer">
                            Technical Engineer
                        </option>
                    </select>

                    <select
                        value={selectedModule}
                        onChange={(e) => setSelectedModule(e.target.value)}
                    >
                        <option value="All">
                            {t('admin.auditLogsPage.allModules')}
                        </option>
                        <option value="Tickets">Tickets</option>
                        <option value="SLA Management">SLA Management</option>
                        <option value="Announcements">Announcements</option>
                        <option value="Knowledge Base">Knowledge Base</option>
                        <option value="Others">Others</option>
                    </select>

                </div>

                {loading && (
                    <p className="no-audit-logs">Loading audit logs...</p>
                )}

                {fetchError && (
                    <p className="no-audit-logs">{fetchError}</p>
                )}

                {!loading && !fetchError && (
                    <div className="audit-logs-table-container">
                        <table className="audit-logs-table">

                            <thead>
                                <tr>
                                    <th>{t('admin.auditLogsPage.logId')}</th>
                                    <th>{t('admin.auditLogsPage.user')}</th>
                                    <th>{t('admin.auditLogsPage.role')}</th>
                                    <th>{t('admin.auditLogsPage.action')}</th>
                                    <th>{t('admin.auditLogsPage.module')}</th>
                                    <th>{t('admin.auditLogsPage.dateTime')}</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentLogs.map((log) => (
                                    <tr key={log.id}>
                                        <td>{log.id}</td>

                                        <td>{log.user}</td>

                                        <td>
                                            <span
                                                className={`audit-role ${log.role.toLowerCase().replace(' ', '-')}`}
                                            >
                                                {getRoleLabel(log.role)}
                                            </span>
                                        </td>

                                        <td>{getActionLabel(log.action)}</td>

                                        <td>{getModuleLabel(log.module)}</td>

                                        <td>{formatDate(log.date)}</td>
                                    </tr>
                                ))}

                                {filteredLogs.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="no-audit-logs">
                                            {t('admin.auditLogsPage.noRecordsFound')}
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>

                    </div>

                )}

                {!loading && !fetchError && filteredLogs.length > 0 && (
                    <div className="audit-pagination">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>

                        <span>
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                            }
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </button>
                    </div>
                )}

            </div>

        </div>
    );
}

export default AuditLogs;