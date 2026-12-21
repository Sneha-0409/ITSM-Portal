import './AdminDashboard.css';
import {
    Ticket,
    Clock,
    Users,
    AlertTriangle,
    CalendarDays,
    RefreshCw,
    CheckCircle
} from 'lucide-react';

function AdminDashboard() {
    return (
        <div className="admin-dashboard-page">

            <div className="admin-welcome-section">

                <div className="admin-welcome-text">
                    <h1>Admin Dashboard</h1>

                    <div className="admin-subtitle">
                        <span className="admin-title-accent"></span>
                        <p>Overview of IT Service Operations</p>
                    </div>
                </div>

                <div className="admin-date">
                    <CalendarDays size={21} />
                    <span>21/12/2026</span>
                </div>

            </div>

            <div className="admin-stats-grid">

                <div className="admin-stat-card total-tickets">
                    <div className="admin-stat-icon">
                        <Ticket size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>Total Tickets</h3>
                        <h2>12</h2>
                        <p>All registered tickets</p>
                    </div>
                </div>

                <div className="admin-stat-card open-tickets">
                    <div className="admin-stat-icon">
                        <RefreshCw size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>Open Tickets</h3>
                        <h2>3</h2>
                        <p>Awaiting resolution</p>
                    </div>
                </div>

                <div className="admin-stat-card technical-engineers">
                    <div className="admin-stat-icon">
                        <Users size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>Technical Engineers</h3>
                        <h2>5</h2>
                        <p>Registered engineers</p>
                    </div>
                </div>

                <div className="admin-stat-card sla-breaches">
                    <div className="admin-stat-icon">
                        <AlertTriangle size={34} />
                    </div>

                    <div className="admin-stat-content">
                        <h3>SLA Breaches</h3>
                        <h2>0</h2>
                        <p>Tickets exceeding SLA</p>
                    </div>
                </div>

            </div>

            <div className="admin-main-grid">

            <div className="admin-recent-tickets">

                <div className="admin-section-header">
                    <h2>Recent Tickets</h2>
                    <button>View All Tickets</button>
                </div>

                <div className="admin-table-container">
                    <table className="admin-tickets-table">

                        <thead>
                            <tr>
                                <th>Ticket ID</th>
                                <th>Subject</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Assigned Engineer</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>INC-1025</td>
                                <td>Network connectivity issue</td>
                                <td><span className="priority-high">High</span></td>
                                <td><span className="status-open">Open</span></td>
                                <td>Amit Verma</td>
                            </tr>

                            <tr>
                                <td>INC-1026</td>
                                <td>Printer not working</td>
                                <td><span className="priority-medium">Medium</span></td>
                                <td><span className="status-resolved">Resolved</span></td>
                                <td>Amit Verma</td>
                            </tr>

                            <tr>
                                <td>INC-1027</td>
                                <td>Email access issue</td>
                                <td><span className="priority-critical">Critical</span></td>
                                <td><span className="status-progress">In Progress</span></td>
                                <td>Priya Singh</td>
                            </tr>

                        </tbody>

                    </table>
                </div>

            </div>

            <div className="admin-right-column">

                <div className="admin-status-overview">

                    <div className="admin-section-header">
                        <h2>
                            <Ticket size={21} />
                            Ticket Status Overview
                        </h2>
                    </div>

                    <div className="admin-status-content">

                        <div className="admin-donut-chart">
                            <div className="admin-donut-hole">
                                <h2>12</h2>
                                <p>Total<br />Tickets</p>
                            </div>
                        </div>

                        <div className="admin-chart-legend">

                            <div className="legend-item">
                                <span className="legend-color resolved-color"></span>
                                <span>Resolved</span>
                                <strong>5 (41.7%)</strong>
                            </div>

                            <div className="legend-item">
                                <span className="legend-color progress-color"></span>
                                <span>In Progress</span>
                                <strong>2 (16.7%)</strong>
                            </div>

                            <div className="legend-item">
                                <span className="legend-color open-color"></span>
                                <span>Open</span>
                                <strong>3 (25.0%)</strong>
                            </div>

                            <div className="legend-item">
                                <span className="legend-color pending-color"></span>
                                <span>Pending</span>
                                <strong>2 (16.7%)</strong>
                            </div>

                        </div>

                    </div>

                </div>

                <div className="admin-sla-overview">
                    <div className="admin-section-header">
                        <h2>SLA Overview</h2>
                    </div>

                        <div className="admin-sla-content">

                            <div className="sla-within">
                                <div className="sla-icon success-icon">
                                    <CheckCircle size={32} />
                                </div>

                                <div>
                                    <h2>100%</h2>
                                    <p>Within SLA</p>
                                </div>
                            </div>

                            <div className="sla-breach">
                                <div className="sla-icon breach-icon">
                                    <AlertTriangle size={32} />
                                </div>

                                <div>
                                    <h2>0</h2>
                                    <p>Breaches</p>
                                </div>
                            </div>

                        </div>
                </div>

            </div>
            </div>

        </div>
    );
}

export default AdminDashboard;