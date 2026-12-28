import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import nclLogo from '../assets/nclLogo.png';
import headerBg from '../assets/header.png';
import './EmployeeLayout.css';
import {
    Headset, Plus
} from 'lucide-react';
import SharedProfileMenu from '../components/SharedProfileMenu';

function EmployeeLayout() {

    const navigate = useNavigate();

    const [fontScale, setFontScale] = useState(() => {
        return Number(localStorage.getItem('fontScale')) || 1;
    });

    const [highContrast, setHighContrast] = useState(() => {
        return localStorage.getItem('highContrast') === 'true';
    });

    // const [language, setLanguage] = useState(() => {
    //     return localStorage.getItem('portalLanguage') || 'en';
    // });

    // Change font size
    const decreaseFont = () => {
        const newSize = Math.max(0.7, fontScale - 0.15);
        setFontScale(newSize);
        localStorage.setItem('fontScale', newSize);
    };

    const resetFont = () => {
        setFontScale(1);
        localStorage.setItem('fontScale', 1);
    };

    const increaseFont = () => {
        const newSize = Math.min(1.4, fontScale + 0.15);
        setFontScale(newSize);
        localStorage.setItem('fontScale', newSize);
    };

    // Toggle high contrast
    const toggleContrast = () => {
        const newValue = !highContrast;
        setHighContrast(newValue);
        localStorage.setItem('highContrast', newValue);
    };

    const { t, i18n } = useTranslation();

    const language = i18n.resolvedLanguage || i18n.language;


    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
    };

    return (
        <div
            className={`employee-dashboard ${highContrast ? 'high-contrast' : ''}`}
            style={{
                '--font-scale': fontScale
            }}
            lang={language === 'hi' ? 'hi' : 'en'}
        >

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

                        <button
                            className="minus"
                            onClick={decreaseFont}
                            title="Decrease font size"
                        >
                            A-
                        </button>

                        <button
                            className="normal"
                            onClick={resetFont}
                            title="Reset font size"
                        >
                            A
                        </button>

                        <button
                            className="plus"
                            onClick={increaseFont}
                            title="Increase font size"
                        >
                            A+
                        </button>

                        <button
                            className="contrast-btn"
                            onClick={toggleContrast}
                            title="Toggle high contrast"
                            aria-pressed={highContrast}
                        >
                            ◐
                        </button>

                    </div>

                    <div className="language-controls">
                        <button
                            type="button"
                            onClick={() => changeLanguage('hi')}
                            className={language === 'hi' ? 'active-language' : ''}
                        >
                            हिन्दी
                        </button>

                        <span>|</span>

                        <button
                            type="button"
                            onClick={() => changeLanguage('en')}
                            className={language === 'en' ? 'active-language' : ''}
                        >
                            English
                        </button>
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

                    <button
                        type="button"
                        className="help-icon"
                        onClick={() => navigate('/help-support')}
                        aria-label="Help and Support"
                    >
                        ?
                    </button>

                    <div className="profile-divider"></div>

                    <SharedProfileMenu
                        className="employee-profile"
                    />

                </div>
            </header>

            <div className="dashboard-layout">

                <nav className="sidebar">

                    <div className="nav-bar">

                        <NavLink to="/employee" className="nav-link">
                            <span className="nav-icon">⌂</span>
                            <span>{t('common.dashboard')}</span>
                        </NavLink>

                        <NavLink to="/my-tickets" className="nav-link">
                            <span className="nav-icon">▱</span>
                            <span>{t('employee.myTickets')}</span>
                        </NavLink>

                        <NavLink to="/create-request" className="nav-link">
                            <Plus className="nav-icon" />
                            <span>{t('employee.createRequest')}</span>
                        </NavLink>

                        <NavLink to="/my-assets" className="nav-link">
                            <span className="nav-icon">▱</span>
                            <span>{t('employee.myAssets')}</span>
                        </NavLink>

                        <NavLink to="/knowledge-base" className="nav-link">
                            <span className="nav-icon">◫</span>
                            <span>{t('employee.knowledgeBase')}</span>
                        </NavLink>

                        <NavLink to="announcements" className="nav-link">
                            <span className="nav-icon">♧</span>
                            <span>{t('employee.announcements')}</span>
                        </NavLink>

                    </div>

                    <div className="sidebar-divider"></div>

                    <NavLink to="help-support" className="nav-link help-link">
                        <span className="nav-icon">♧</span>
                        <span>{t('employee.helpSupport')}</span>
                    </NavLink>

                </nav>

                <main className="dashboard-content">
                    <Outlet />
                </main>

            </div>

            <footer className="portal-footer">

                <div className="footer-support">
                    <Headset size={19} />
                    <span>{t('employee.itSupport')} </span>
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
                    <a href="#">{t('common.terms')}</a>
                </div>

            </footer>

        </div>
    );
}

export default EmployeeLayout;