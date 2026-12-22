import './SLAManagement.css';
import { useAdminData } from '../../context/AdminDataContext.jsx';
import { useEffect, useState } from 'react';

function SLAManagement() {
    const { tickets } = useAdminData();
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {

        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 30000);

        return () => clearInterval(interval);

    }, []);

    const slaDurations = {
        Critical: 4,
        High: 8,
        Medium: 24,
        Low: 48
    };

    const getSlaDeadline = (ticket) => {

        if (!ticket.createdAt || !slaDurations[ticket.priority]) {
            return null;
        }

        const deadline = new Date(ticket.createdAt);

        deadline.setHours(
            deadline.getHours() + slaDurations[ticket.priority]
        );

        return deadline;
    };

    const getSlaStatus = (ticket) => {

        const deadline = getSlaDeadline(ticket);

        if (!deadline) {
            return 'Not Calculated';
        }

        if (ticket.status === 'Resolved') {

            if (!ticket.resolvedAt) {
                return 'Not Calculated';
            }
            const resolvedTime = new Date(ticket.resolvedAt);

            return resolvedTime <= deadline
                ? 'Met'
                : 'Breached';
        }

        return new Date() > deadline
            ? 'Breached'
            : 'Active';
    };

    const getRemainingTime = (ticket) => {

        const deadline = getSlaDeadline(ticket);

        if (!deadline || getSlaStatus(ticket) !== 'Active') {
            return '-';
        }

        const remainingMilliseconds = deadline - currentTime;

        const hours = Math.floor(remainingMilliseconds / (1000 * 60 * 60));

        const minutes = Math.floor(
            (remainingMilliseconds % (1000 * 60 * 60)) / (1000 * 60)
        );

        return `${hours}h ${minutes}m remaining`;
    };

    return (
        <div className="sla-management-page">

            <div className="sla-page-header">
                <h1>SLA Management</h1>
                <p>Monitor ticket resolution deadlines and SLA compliance.</p>
            </div>

            <div className="sla-summary-cards">

                <div className="sla-card">
                    <h3>Total Tickets</h3>
                    <h2>{tickets.length}</h2>
                </div>

                <div className="sla-card">
                    <h3>SLA Met</h3>
                    <h2>{tickets.filter(ticket => getSlaStatus(ticket) === 'Met').length}</h2>
                </div>

                <div className="sla-card">
                    <h3>SLA Breached</h3>
                    <h2>
                        {tickets.filter(ticket => getSlaStatus(ticket) === 'Breached').length}
                    </h2>
                </div>

            </div>

            <div className="sla-policies-section">

                <h2>SLA Policies</h2>
                <p>Resolution time limits based on ticket priority.</p>

                <div className="sla-policies-grid">

                    <div className="sla-policy-card">
                        <span className="sla-priority critical">Critical</span>
                        <h3>4 Hours</h3>
                        <p>Resolution Deadline</p>
                    </div>

                    <div className="sla-policy-card">
                        <span className="sla-priority high">High</span>
                        <h3>8 Hours</h3>
                        <p>Resolution Deadline</p>
                    </div>

                    <div className="sla-policy-card">
                        <span className="sla-priority medium">Medium</span>
                        <h3>24 Hours</h3>
                        <p>Resolution Deadline</p>
                    </div>

                    <div className="sla-policy-card">
                        <span className="sla-priority low">Low</span>
                        <h3>48 Hours</h3>
                        <p>Resolution Deadline</p>
                    </div>

                </div>

            </div>

            <div className="sla-monitoring-section">

                <h2>SLA Monitoring</h2>
                <p>Track ticket resolution deadlines and current SLA status.</p>

                <div className="sla-table-container">

                    <table className="sla-table">

                        <thead>
                            <tr>
                                <th>Ticket ID</th>
                                <th>Priority</th>
                                <th>Resolution Deadline</th>
                                <th>Time Remaining</th>
                                <th>SLA Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {tickets.map((ticket) => (

                                <tr key={ticket.id}>

                                    <td>{ticket.id}</td>

                                    <td>
                                        <span className={`sla-priority ${ticket.priority.toLowerCase()}`}>
                                            {ticket.priority}
                                        </span>
                                    </td>

                                    <td>
                                        {getSlaDeadline(ticket)
                                            ? getSlaDeadline(ticket).toLocaleString('en-IN')
                                            : 'Not calculated'}
                                    </td>

                                    <td>
                                        {getRemainingTime(ticket)}
                                    </td>

                                    <td>
                                        <span className={`sla-status ${getSlaStatus(ticket) === 'Met'
                                            ? 'met'
                                            : getSlaStatus(ticket) === 'Breached'
                                                ? 'breached'
                                                : 'pending'
                                            }`}>
                                            {getSlaStatus(ticket)}
                                        </span>
                                    </td>

                                </tr>

                            ))}

                            {tickets.length === 0 && (
                                <tr>
                                    <td colSpan="5">No tickets available.</td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default SLAManagement;