import { useState, useRef } from 'react';
import nclLogo from '../assets/nclLogo.png';
import headerBg from '../assets/header.png';
import './EmployeePage.css';
import {
    Ticket,
    RefreshCw,
    Hourglass,
    CircleCheck,
    Plus,
    Laptop,
    Download,
    Monitor,
    ChevronRight,
    ArrowRight,
    Headphones,
    Headset,
    CalendarDays
} from 'lucide-react';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';

function Employee() {
    const currentDate = new Intl.DateTimeFormat('en-GB', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).format(new Date());

    const [selectedDate, setSelectedDate] = useState(new Date());
    const dateInputRef = useRef(null);

    return (
        <div className="employee-dashboard">
            <header className="government-header"
                style={{ backgroundImage: `url(${headerBg})` }}>
                <div className="brand">
                    <img src={nclLogo} alt="NCL Logo" />

                    <div className="brand-text">
                        <h2>नॉर्दर्न कोलफील्ड्स लिमिटेड</h2>
                        <h2>Northern Coalfields Limited</h2>
                        <p>A Subsidiary of Coal India Limited</p>
                    </div>
                </div>

                <div className="header-preferences">
                    <div className="font-controls">
                        <button className="minus">A-</button>
                        <button className="normal">A</button>
                        <button className="plus">A+</button>
                        <button className="contrast-btn">◐</button>
                    </div>

                    <div className="language-controls">
                        <button>हिन्दी</button>
                        <span>|</span>
                        <button>English</button>
                    </div>
                </div>
            </header>
            <header
                className="portal-header">
                <div className="portal-brand">
                    <h1>
                        <span>ITSM</span> Portal
                    </h1>
                </div>

                <div className="portal-divider"></div>

                <p className="portal-title">IT Service Management System
                </p>

                <div className="portal-actions">
                    <button className="notification-icon">
                        <span className="notification-dot"></span>
                        <span>🔔</span>
                    </button>

                    <button className="help-icon">
                        ?
                    </button>

                    <div className="profile-divider"></div>

                    <div className="employee-profile">
                        <div className="profile-avatar">S</div>

                        <div className="profile-details">
                            <h3>Sneha</h3>
                            <p>Employee (EID: 094672)</p>
                        </div>

                        <button className="profile-dropdown">⌄</button>
                    </div>
                </div>
            </header>

            {/*Sidebar Navbar*/}
            <div className="dashboard-layout">

                <nav className="sidebar">

                    <div className="nav-bar">

                        <a href="#" className="nav-link active">
                            <span className="nav-icon">⌂</span>
                            <span>Dashboard</span>
                        </a>

                        <a href="#" className="nav-link">
                            <span className="nav-icon">▱</span>
                            <span>My Tickets</span>
                        </a>

                        <a href="#" className="nav-link">
                            <span className="nav-icon">+</span>
                            <span>Create Request</span>
                        </a>

                        <a href="#" className="nav-link">
                            <span className="nav-icon">▱</span>
                            <span>My Assets</span>
                        </a>

                        <a href="#" className="nav-link">
                            <span className="nav-icon">◫</span>
                            <span>Knowledge Base</span>
                        </a>

                        <a href="#" className="nav-link">
                            <span className="nav-icon">♧</span>
                            <span>Announcements</span>
                        </a>

                    </div>

                    <div className="sidebar-divider"></div>

                    <a href="#" className="nav-link help-link">
                        <span className="nav-icon">♧</span>
                        <span>Help &amp; Support</span>
                    </a>

                </nav>

                <main className="dashboard-content">
                    <div className="dashboard-page-heading">
                        <h1>Employee Dashboard</h1>

                    <div className="dashboard-date">

                        <CalendarDays
                            size={25}
                            onClick={() => dateInputRef.current?.showPicker()}
                            className="calendar-icon"
                        />

                        <input
                            ref={dateInputRef}
                            id="dashboard-date-input"
                            type="date"
                            value={selectedDate.toLocaleDateString('en-CA')}
                            max={new Date().toLocaleDateString('en-CA')}
                            onChange={(e) => {
                                const [year, month, day] = e.target.value.split('-').map(Number);
                                setSelectedDate(new Date(year, month - 1, day));
                            }}
                        />
                        </div>

                    </div>

                    <div className="welcome-section">
                        <div className="dash-divider"></div>
                        <p className="welcome-msg">
                            Welcome Back, Sneha!
                        </p>
                    </div>


                    {/* Ticket Summary Cards */}
                    <div className="ticket-summary">

                        <div className="summary-card tickets-card">
                            <Ticket className="summary-icon" />
                            <div className="summary-details">
                                <h3>My Tickets</h3>
                                <p>4</p>
                            </div>
                        </div>

                        <div className="summary-card progress-card">
                            <RefreshCw className="summary-icon" />
                            <div className="summary-details">
                                <h3>In Progress</h3>
                                <p>2</p>
                            </div>
                        </div>

                        <div className="summary-card pending-card">
                            <Hourglass className="summary-icon" />
                            <div className="summary-details">
                                <h3>Pending</h3>
                                <p>1</p>
                            </div>
                        </div>

                        <div className="summary-card resolved-card">
                            <CircleCheck className="summary-icon" />
                            <div className="summary-details">
                                <h3>Resolved</h3>
                                <p>1</p>
                            </div>
                        </div>

                    </div>

                    <div className="dashboard-lower-section">

                        <div className="recent-tickets-card">

                            <div className="section-heading">

                                <div className="heading-left">
                                    <Ticket size={25} />
                                    <h2>My Recent Tickets</h2>
                                </div>

                                <a href="#">
                                    View All Tickets
                                    <ArrowRight size={20} />
                                </a>

                            </div>

                            <table className="recent-tickets-table">

                                <thead>
                                    <tr>
                                        <th>Ticket ID</th>
                                        <th>Subject</th>
                                        <th>Category</th>
                                        <th>Status</th>
                                        <th>Last Updated</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    <tr>
                                        <td>NCL-IT-1084</td>
                                        <td>Email access not working</td>
                                        <td>User Access</td>
                                        <td><span className="status in-progress">In Progress</span></td>
                                        <td>16 Dec 2026, 10:24 AM</td>
                                    </tr>

                                    <tr>
                                        <td>NCL-IT-1079</td>
                                        <td>Software installation request (AutoCAD)</td>
                                        <td>Software</td>
                                        <td><span className="status pending">Pending</span></td>
                                        <td>15 Dec 2026, 04:17 PM</td>
                                    </tr>

                                    <tr>
                                        <td>NCL-IT-1072</td>
                                        <td>Laptop battery replacement</td>
                                        <td>Hardware</td>
                                        <td><span className="status resolved">Resolved</span></td>
                                        <td>14 Dec 2026, 11:03 AM</td>
                                    </tr>

                                    <tr>
                                        <td>NCL-IT-1068</td>
                                        <td>VPN connectivity issue</td>
                                        <td>Network</td>
                                        <td><span className="status in-progress">In Progress</span></td>
                                        <td>13 Dec 2026, 05:48 PM</td>
                                    </tr>

                                </tbody>

                            </table>
                        </div>

                        <div className="quick-actions-card">

                            <div className="section-heading">
                                <div className="heading-left">
                                    <Headphones size={25} />
                                    <h2>Quick Actions</h2>
                                </div>
                            </div>

                            <div className="quick-actions-grid">

                                <button className="quick-action">
                                    <Plus size={35} />
                                    <span>Raise a New Request</span>
                                    <ChevronRight size={22} />
                                </button>

                                <button className="quick-action">
                                    <Laptop size={35} />
                                    <span>Report an IT Issue</span>
                                    <ChevronRight size={22} />
                                </button>

                                <button className="quick-action">
                                    <Download size={35} />
                                    <span>Request Software</span>
                                    <ChevronRight size={22} />
                                </button>

                                <button className="quick-action">
                                    <Monitor size={35} />
                                    <span>Request Hardware</span>
                                    <ChevronRight size={22} />
                                </button>

                            </div>

                        </div>

                    </div>

                </main>

            </div>

            <footer className="portal-footer">

                <div className="footer-support">
                    <Headset size={19} />
                    <span>IT Support: </span>
                    <span>0120-1234567 </span>
                    <span className="footer-separator">| </span>
                    <span>itsupport@ncl.co.in </span>
                </div>

                <div className="footer-copyright">
                    <span>© NCL </span>
                    <span className="footer-separator">|</span>
                    <span>ITSM Portal</span>
                </div>

                <div className="footer-terms">
                    <a href="#">Terms & Conditions</a>
                </div>

            </footer>

        </div>
    );
}

export default Employee;