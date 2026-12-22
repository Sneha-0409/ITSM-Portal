import { useState } from 'react';
import './AuditLogs.css';

const initialAuditLogs = [
    {
        id: 'LOG-1001',
        user: 'Admin',
        role: 'Admin',
        action: 'Assigned ticket INC-1025 to Amit Verma',
        module: 'Tickets',
        date: '2026-12-22T09:30:00'
    },
    {
        id: 'LOG-1002',
        user: 'Sneha Sharma',
        role: 'Employee',
        action: 'Created ticket INC-1028',
        module: 'Tickets',
        date: '2026-12-22T10:15:00'
    },
    {
        id: 'LOG-1003',
        user: 'Admin',
        role: 'Admin',
        action: 'Updated SLA policy',
        module: 'SLA Management',
        date: '2026-12-21T14:20:00'
    },
    {
        id: 'LOG-1004',
        user: 'Admin',
        role: 'Admin',
        action: 'Published an announcement',
        module: 'Announcements',
        date: '2026-12-20T11:00:00'
    },
    {
        id: 'LOG-1005',
        user: 'Amit Verma',
        role: 'Technical Engineer',
        action: 'Updated ticket INC-1025 status',
        module: 'Tickets',
        date: '2026-12-20T15:45:00'
    },
    {
        id: 'LOG-1006',
        user: 'Admin',
        role: 'Admin',
        action: 'Updated Knowledge Base article',
        module: 'Knowledge Base',
        date: '2026-12-19T12:30:00'
    }
];

function AuditLogs() {
    const [auditLogs, setAuditLogs] = useState(initialAuditLogs);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState('All');
    const [selectedModule, setSelectedModule] = useState('All');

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

    return (
        <div className="admin-audit-logs-page">

            <div className="admin-audit-logs-header">
                <div>
                    <h1>Audit Logs</h1>
                    <p>
                        Monitor and review important activities performed
                        across the ITSM Portal.
                    </p>
                </div>
            </div>

            <div className="audit-summary-cards">

                <div className="audit-summary-card">
                    <p>Total Activities</p>
                    <h2>{totalActivities}</h2>
                </div>

                <div className="audit-summary-card">
                    <p>Admin Activities</p>
                    <h2>{adminActivities}</h2>
                </div>

                <div className="audit-summary-card">
                    <p>User Activities</p>
                    <h2>{userActivities}</h2>
                </div>

            </div>

            <div className="audit-logs-section">

                <div className="audit-logs-section-header">
                    <div>
                        <h2>All Activities</h2>
                        <p>View a history of activities performed across the portal.</p>
                    </div>
                </div>

                <div className="audit-logs-controls">

                    <input
                        type="text"
                        placeholder="Search by user, action or Log ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                    >
                        <option value="All">All Roles</option>
                        <option value="Admin">Admin</option>
                        <option value="Employee">Employee</option>
                        <option value="Technical Engineer">Technical Engineer</option>
                    </select>

                    <select
                        value={selectedModule}
                        onChange={(e) => setSelectedModule(e.target.value)}
                    >
                        <option value="All">All Modules</option>
                        <option value="Tickets">Tickets</option>
                        <option value="SLA Management">SLA Management</option>
                        <option value="Announcements">Announcements</option>
                        <option value="Knowledge Base">Knowledge Base</option>
                        <option value="Others">Others</option>
                    </select>

                </div>

                <div className="audit-logs-table-container">
                    <table className="audit-logs-table">

                        <thead>
                            <tr>
                                <th>Log ID</th>
                                <th>User</th>
                                <th>Role</th>
                                <th>Action</th>
                                <th>Module</th>
                                <th>Date & Time</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredLogs.map((log) => (
                                <tr key={log.id}>
                                    <td>{log.id}</td>
                                    <td>{log.user}</td>
                                    <td>
                                        <span className={`audit-role ${log.role.toLowerCase().replace(' ', '-')}`}>
                                            {log.role}
                                        </span>
                                    </td>
                                    <td>{log.action}</td>
                                    <td>{log.module}</td>
                                    <td>
                                        {new Date(log.date).toLocaleString('en-IN')}
                                    </td>
                                </tr>
                            ))}

                            {filteredLogs.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="no-audit-logs">
                                        No audit records found.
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

export default AuditLogs;