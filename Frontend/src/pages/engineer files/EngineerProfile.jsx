
import { useMemo } from 'react';
import {
    User, Mail, Building2, Briefcase, ShieldCheck,
    CheckCircle, Clock, Ticket, Activity
} from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import './EngineerProfile.css';

const CURRENT_ENGINEER_NAME = 'Amit Verma';

function EngineerProfile() {
    const { engineers, setEngineers, tickets } = useAdminData();

    const engineer = engineers.find(
        (item) => item.name === CURRENT_ENGINEER_NAME
    );

    const myTickets = useMemo(
        () => tickets.filter(
            (ticket) => ticket.engineer === CURRENT_ENGINEER_NAME
        ),
        [tickets]
    );

    const activeCount = myTickets.filter(
        (ticket) => ['Open', 'In Progress'].includes(ticket.status)
    ).length;

    const resolvedCount = myTickets.filter(
        (ticket) => ['Resolved', 'Closed'].includes(ticket.status)
    ).length;

    const updateAvailability = (newAvailability) => {
        setEngineers((previousEngineers) =>
            previousEngineers.map((item) =>
                item.name === CURRENT_ENGINEER_NAME
                    ? { ...item, availability: newAvailability }
                    : item
            )
        );
    };

    if (!engineer) {
        return (
            <div className="engineer-page">
                <div className="engineer-profile-not-found">
                    <User size={35} />
                    <h2>Engineer profile not found</h2>
                    <p>
                        The engineer record could not be found in the current portal data.
                    </p>
                </div>
            </div>
        );
    }

    const availability = engineer.availability || 'Available';

    return (
        <div className="engineer-page">
            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">ENGINEER WORKSPACE</p>
                    <h1>My Profile</h1>
                    <p>View your registered information and work summary.</p>
                </div>
            </div>

            <section className="engineer-profile-card">
                <div className="engineer-profile-banner">
                    <div className="engineer-profile-avatar">
                        <User size={34} />
                    </div>
                    <div>
                        <h2>{engineer.name}</h2>
                        <p>Technical Engineer</p>
                        <span className="engineer-profile-id">{engineer.id}</span>
                    </div>
                </div>

                <div className="engineer-profile-content">
                    <div className="engineer-profile-section-title">
                        <h3>Personal & Professional Information</h3>
                        <ShieldCheck size={19} />
                    </div>

                    <div className="engineer-profile-info-grid">
                        <div className="engineer-profile-info-item">
                            <User size={18} />
                            <div>
                                <span>Full Name</span>
                                <strong>{engineer.name || '—'}</strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Briefcase size={18} />
                            <div>
                                <span>Employee ID</span>
                                <strong>{engineer.eid || '—'}</strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Mail size={18} />
                            <div>
                                <span>Email Address</span>
                                <strong>{engineer.email || 'Not provided'}</strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Building2 size={18} />
                            <div>
                                <span>Department</span>
                                <strong>{engineer.department || 'Not specified'}</strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Briefcase size={18} />
                            <div>
                                <span>Specialization</span>
                                <strong>{engineer.specialization || 'Not specified'}</strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <ShieldCheck size={18} />
                            <div>
                                <span>System Role</span>
                                <strong>Technical Engineer</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="engineer-profile-lower-grid">
                <section className="engineer-profile-card engineer-availability-card">
                    <div className="engineer-profile-section-title">
                        <h3>Availability Status</h3>
                        <Activity size={19} />
                    </div>

                    <div className="engineer-availability-current">
                        <span className={`engineer-availability-dot ${availability.toLowerCase().replace(/\s+/g, '-')
                            }`} />
                        <div>
                            <strong>{availability}</strong>
                            <p>Your current availability in the ITSM portal</p>
                        </div>
                    </div>

                    <label htmlFor="engineer-availability">Update availability</label>
                    <select
                        id="engineer-availability"
                        value={availability}
                        onChange={(event) => updateAvailability(event.target.value)}
                    >
                        <option value="Available">Available</option>
                        <option value="Busy">Busy</option>
                        <option value="On Leave">On Leave</option>
                    </select>

                    <p className="engineer-profile-note">
                        Availability is used by the Admin when assigning tickets.
                    </p>
                </section>

                <section className="engineer-profile-card engineer-work-summary">
                    <div className="engineer-profile-section-title">
                        <h3>Work Summary</h3>
                        <Ticket size={19} />
                    </div>

                    <div className="engineer-summary-row">
                        <span><Ticket size={16} /> Total Assigned</span>
                        <strong>{myTickets.length}</strong>
                    </div>
                    <div className="engineer-summary-row">
                        <span><Clock size={16} /> Active Tickets</span>
                        <strong>{activeCount}</strong>
                    </div>
                    <div className="engineer-summary-row">
                        <span><CheckCircle size={16} /> Resolved / Closed</span>
                        <strong>{resolvedCount}</strong>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default EngineerProfile;
