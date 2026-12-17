import nclLogo from '../assets/nclLogo.png';
import headerBg from '../assets/header.png';
import './EmployeePage.css';
import {
    Ticket,
    RefreshCw,
    Hourglass,
    CircleCheck
} from 'lucide-react';

function Employee() {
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
                    <h1>Employee Dashboard</h1>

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

                </main>

            </div>

        </div>
    );
}

export default Employee;