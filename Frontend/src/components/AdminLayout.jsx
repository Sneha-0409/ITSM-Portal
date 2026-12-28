
import { Outlet, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import nclLogo from '../assets/nclLogo.png';
import headerBg from '../assets/header.png';
import './AdminLayout.css';
import SharedProfileMenu from '../components/SharedProfileMenu';

import {
    Headset,
    LayoutDashboard,
    Ticket,
    Users,
    UserCog,
    Clock,
    BookOpen,
    Megaphone,
    History,
    Settings
} from 'lucide-react';

function AdminLayout() {
    const { t, i18n } = useTranslation();

    const [fontScale, setFontScale] = useState(() => {
        return Number(localStorage.getItem('fontScale')) || 1;
    });

    const language = i18n.resolvedLanguage || i18n.language;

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

    return (
        <div
            className="admin-dashboard"
            style={{ '--font-scale': fontScale }}
        >

            {/* NCL Government Header */}
            <header
                className="government-header"
                style={{ backgroundImage: `url(${headerBg})` }}
            >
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
                            type="button"
                            className="minus"
                            onClick={decreaseFont}
                            aria-label={t('admin.decreaseFont')}
                            title={t('admin.decreaseFont')}
                        >
                            A-
                        </button>

                        <button
                            type="button"
                            className="normal"
                            onClick={resetFont}
                            aria-label={t('admin.resetFont')}
                            title={t('admin.resetFont')}
                        >
                            A
                        </button>

                        <button
                            type="button"
                            className="plus"
                            onClick={increaseFont}
                            aria-label={t('admin.increaseFont')}
                            title={t('admin.increaseFont')}
                        >
                            A+
                        </button>

                        <button
                            type="button"
                            className="contrast-btn"
                            aria-label={t('admin.highContrast')}
                            title={t('admin.highContrast')}
                        >
                            ◐
                        </button>
                    </div>

                    <div className="language-controls">
                        <button
                            type="button"
                            className={language === 'hi' ? 'active' : ''}
                            onClick={() => i18n.changeLanguage('hi')}
                        >
                            हिन्दी
                        </button>

                        <span>|</span>

                        <button
                            type="button"
                            className={language === 'en' ? 'active' : ''}
                            onClick={() => i18n.changeLanguage('en')}
                        >
                            English
                        </button>
                    </div>

                </div>
            </header>

            {/* ITSM Navigation Header */}
            <header className="portal-header">

                <div className="portal-brand">
                    <h1><span>ITSM</span> Portal</h1>
                </div>

                <div className="portal-divider"></div>

                <p className="portal-title">
                    IT Service Management System
                </p>

                <div className="portal-actions">

                    <button
                        type="button"
                        className="notification-icon"
                        aria-label={t('common.notifications')}
                    >
                        <span className="notification-dot"></span>
                        <span>🔔</span>
                    </button>

                    <button
                        type="button"
                        className="help-icon"
                        aria-label={t('common.help')}
                    >
                        ?
                    </button>

                    <div className="profile-divider"></div>

                    <SharedProfileMenu
                        className="admin-profile"
                    />

                </div>
            </header>

            {/* Admin Sidebar and Page Content */}
            <div className="admin-layout">

                <nav className="admin-sidebar">

                    <div className="admin-nav-bar">

                        <NavLink to="/admin" end className="admin-nav-link">
                            <LayoutDashboard size={19} />
                            <span>{t('common.dashboard')}</span>
                        </NavLink>

                        <NavLink to="/admin/tickets" className="admin-nav-link">
                            <Ticket size={19} />
                            <span>{t('admin.allTickets')}</span>
                        </NavLink>

                        <NavLink to="/admin/users" className="admin-nav-link">
                            <Users size={19} />
                            <span>{t('admin.userManagementLabel')}</span>
                        </NavLink>

                        <NavLink to="/admin/engineers" className="admin-nav-link">
                            <UserCog size={19} />
                            <span>{t('admin.technicalEngineers')}</span>
                        </NavLink>

                        <NavLink to="/admin/sla" className="admin-nav-link">
                            <Clock size={19} />
                            <span>{t('admin.slaManagement')}</span>
                        </NavLink>

                        <NavLink to="/admin/knowledge-base" className="admin-nav-link">
                            <BookOpen size={19} />
                            <span>{t('employee.knowledgeBase')}</span>
                        </NavLink>

                        <NavLink to="/admin/announcements" className="admin-nav-link">
                            <Megaphone size={19} />
                            <span>{'employee.announcements' && t('employee.announcements')}</span>
                        </NavLink>

                        <NavLink to="/admin/audit-logs" className="admin-nav-link">
                            <History size={19} />
                            <span>{t('admin.auditLogs')}</span>
                        </NavLink>

                        <NavLink to="/admin/settings" className="admin-nav-link">
                            <Settings size={19} />
                            <span>{t('common.settings')}</span>
                        </NavLink>

                    </div>

                </nav>

                <main className="admin-content">
                    <Outlet />
                </main>

            </div>

            {/* Footer */}
            <footer className="portal-footer">

                <div className="footer-support">
                    <Headset size={19} />
                    <span>{t('employee.itSupport')}: </span>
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

export default AdminLayout;
