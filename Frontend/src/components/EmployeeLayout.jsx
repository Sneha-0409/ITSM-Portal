import { Outlet, NavLink } from 'react-router-dom';
import nclLogo from '../assets/nclLogo.png';
import headerBg from '../assets/header.png';
import './EmployeeLayout.css';
import {
    Headset
} from 'lucide-react';

function EmployeeLayout(){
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

            <div className="dashboard-layout">

                <nav className="sidebar">

                    <div className="nav-bar">

                        <NavLink to="/employee" className="nav-link">
                            <span className="nav-icon">⌂</span>
                            <span>Dashboard</span>
                        </NavLink>

                        <NavLink to="/my-tickets" className="nav-link">
                            <span className="nav-icon">▱</span>
                            <span>My Tickets</span>
                        </NavLink>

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
                    <Outlet />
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

export default EmployeeLayout;