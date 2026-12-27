// // import { Outlet, NavLink } from 'react-router-dom';
// // import nclLogo from '../assets/nclLogo.png';
// // import headerBg from '../assets/header.png';
// // import './EngineerLayout.css';

// // import {
// //     Headset,
// //     LayoutDashboard,
// //     Ticket,
// //     History,
// //     BookOpen,
// //     UserCircle
// // } from 'lucide-react';

// // function EngineerLayout() {
// //     return (
// //         <div className="engineer-dashboard">

// //             {/* NCL Government Header */}
// //             <header
// //                 className="government-header"
// //                 style={{ backgroundImage: `url(${headerBg})` }}
// //             >
// //                 <div className="brand">
// //                     <img src={nclLogo} alt="NCL Logo" />

// //                     <div className="brand-text">
// //                         <h2>नॉर्दर्न कोलफील्ड्स लिमिटेड</h2>
// //                         <h2>Northern Coalfields Limited</h2>
// //                         <p>A Subsidiary of Coal India Limited</p>
// //                     </div>
// //                 </div>

// //                 <div className="header-preferences">
// //                     <div className="font-controls">
// //                         <button className="minus">A-</button>
// //                         <button className="normal">A</button>
// //                         <button className="plus">A+</button>
// //                         <button className="contrast-btn">◐</button>
// //                     </div>

// //                     <div className="language-controls">
// //                         <button>हिन्दी</button>
// //                         <span>|</span>
// //                         <button>English</button>
// //                     </div>
// //                 </div>
// //             </header>

// //             {/* ITSM Navigation Header */}
// //             <header className="portal-header">
// //                 <div className="portal-brand">
// //                     <h1><span>ITSM</span> Portal</h1>
// //                 </div>

// //                 <div className="portal-divider"></div>

// //                 <p className="portal-title">
// //                     IT Service Management System
// //                 </p>

// //                 <div className="portal-actions">
// //                     <button className="notification-icon">
// //                         <span className="notification-dot"></span>
// //                         <span>🔔</span>
// //                     </button>

// //                     <button className="help-icon">?</button>

// //                     <div className="profile-divider"></div>

// //                     <div className="engineer-profile">
// //                         <div className="profile-avatar">E</div>

// //                         <div className="profile-details">
// //                             <h3>Technical Engineer</h3>
// //                             <p>IT Department</p>
// //                         </div>

// //                         <button className="profile-dropdown">⌄</button>
// //                     </div>
// //                 </div>
// //             </header>

// //             {/* Engineer Sidebar and Page Content */}
// //             <div className="engineer-layout">

// //                 <nav className="engineer-sidebar">

// //                     <div className="engineer-nav-bar">

// //                         <NavLink to="/engineer" end className="engineer-nav-link">
// //                             <LayoutDashboard size={19} />
// //                             <span>Dashboard</span>
// //                         </NavLink>

// //                         <NavLink to="/engineer/tickets" className="engineer-nav-link">
// //                             <Ticket size={19} />
// //                             <span>My Assigned Tickets</span>
// //                         </NavLink>

// //                         <NavLink to="/engineer/history" className="engineer-nav-link">
// //                             <History size={19} />
// //                             <span>Ticket History</span>
// //                         </NavLink>

// //                         <NavLink to="/engineer/knowledge-base" className="engineer-nav-link">
// //                             <BookOpen size={19} />
// //                             <span>Knowledge Base</span>
// //                         </NavLink>

// //                         <NavLink to="/engineer/profile" className="engineer-nav-link">
// //                             <UserCircle size={19} />
// //                             <span>My Profile</span>
// //                         </NavLink>

// //                     </div>

// //                 </nav>

// //                 <main className="engineer-content">
// //                     <Outlet />
// //                 </main>

// //             </div>

// //             {/* Footer */}
// //             <footer className="portal-footer">

// //                 <div className="footer-support">
// //                     <Headset size={19} />
// //                     <span>IT Support: </span>
// //                     <span>0120-1234567 </span>
// //                     <span className="footer-separator">| </span>
// //                     <span>itsupport@ncl.co.in </span>
// //                 </div>

// //                 <div className="footer-copyright">
// //                     <span>© NCL </span>
// //                     <span className="footer-separator">|</span>
// //                     <span>ITSM Portal</span>
// //                 </div>

// //                 <div className="footer-terms">
// //                     <a href="#">Terms & Conditions</a>
// //                 </div>

// //             </footer>

// //         </div>
// //     );
// // }

// // export default EngineerLayout;

// import { Outlet, NavLink } from 'react-router-dom';
// import { useState } from 'react';

// import nclLogo from '../assets/nclLogo.png';
// import headerBg from '../assets/header.png';
// import './EngineerLayout.css';

// import {
//     Headset,
//     LayoutDashboard,
//     Ticket,
//     History,
//     BookOpen,
//     UserCircle
// } from 'lucide-react';

// function EngineerLayout() {
//     const [fontScale, setFontScale] = useState(() => {
//         return Number(localStorage.getItem('engineerFontScale')) || 1;
//     });

//     const [highContrast, setHighContrast] = useState(() => {
//         return localStorage.getItem('engineerHighContrast') === 'true';
//     });

//     const [language, setLanguage] = useState(() => {
//         return localStorage.getItem('engineerLanguage') || 'en';
//     });

//     const changeLanguage = (lang) => {
//         setLanguage(lang);
//         localStorage.setItem('engineerLanguage', lang);
//     };

//     const decreaseFont = () => {
//         const newSize = Math.max(0.7, fontScale - 0.15);
//         setFontScale(newSize);
//         localStorage.setItem('engineerFontScale', newSize);
//     };

//     const resetFont = () => {
//         setFontScale(1);
//         localStorage.setItem('engineerFontScale', 1);
//     };

//     const increaseFont = () => {
//         const newSize = Math.min(1.4, fontScale + 0.15);
//         setFontScale(newSize);
//         localStorage.setItem('engineerFontScale', newSize);
//     };

//     const toggleContrast = () => {
//         const newValue = !highContrast;
//         setHighContrast(newValue);
//         localStorage.setItem('engineerHighContrast', newValue);
//     };

//     return (
//         <div
//             className={`engineer-dashboard ${highContrast ? 'high-contrast' : ''}`}
//             style={{ '--font-scale': fontScale }}
//         >

//             {/* NCL Government Header */}
//             <header
//                 className="government-header"
//                 style={{ backgroundImage: `url(${headerBg})` }}
//             >
//                 <div className="brand">
//                     <img src={nclLogo} alt="NCL Logo" />

//                     <div className="brand-text">
//                         <h2>नॉर्दर्न कोलफील्ड्स लिमिटेड</h2>
//                         <h2>Northern Coalfields Limited</h2>
//                         <p>A Subsidiary of Coal India Limited</p>
//                     </div>
//                 </div>

//                 <div className="header-preferences">
//                     <div className="font-controls">
//                         <button className="minus" onClick={decreaseFont}>
//                             A-
//                         </button>

//                         <button className="normal" onClick={resetFont}>
//                             A
//                         </button>

//                         <button className="plus" onClick={increaseFont}>
//                             A+
//                         </button>

//                         <button
//                             className="contrast-btn"
//                             onClick={toggleContrast}
//                             aria-label="Toggle high contrast"
//                             aria-pressed={highContrast}
//                         >
//                             ◐
//                         </button>
//                     </div>

//                     <div className="language-controls">
//                         <button
//                             className={language === 'hi' ? 'active' : ''}
//                             onClick={() => changeLanguage('hi')}
//                         >
//                             हिन्दी
//                         </button>

//                         <span>|</span>

//                         <button
//                             className={language === 'en' ? 'active' : ''}
//                             onClick={() => changeLanguage('en')}
//                         >
//                             English
//                         </button>
//                     </div>
//                 </div>
//             </header>

//             {/* ITSM Navigation Header */}
//             <header className="portal-header">
//                 <div className="portal-brand">
//                     <h1><span>ITSM</span> Portal</h1>
//                 </div>

//                 <div className="portal-divider"></div>

//                 <p className="portal-title">
//                     IT Service Management System
//                 </p>

//                 <div className="portal-actions">
//                     <button className="notification-icon">
//                         <span className="notification-dot"></span>
//                         <span>🔔</span>
//                     </button>

//                     <button className="help-icon">?</button>

//                     <div className="profile-divider"></div>

//                     <div className="engineer-profile">
//                         <div className="profile-avatar">E</div>

//                         <div className="profile-details">
//                             <h3>Technical Engineer</h3>
//                             <p>IT Department</p>
//                         </div>

//                         <button className="profile-dropdown">⌄</button>
//                     </div>
//                 </div>
//             </header>

//             {/* Engineer Sidebar and Page Content */}
//             <div className="engineer-layout">

//                 <nav className="engineer-sidebar">
//                     <div className="engineer-nav-bar">

//                         <NavLink
//                             to="/engineer"
//                             end
//                             className="engineer-nav-link"
//                         >
//                             <LayoutDashboard size={19} />
//                             <span>Dashboard</span>
//                         </NavLink>

//                         <NavLink
//                             to="/engineer/tickets"
//                             className="engineer-nav-link"
//                         >
//                             <Ticket size={19} />
//                             <span>My Assigned Tickets</span>
//                         </NavLink>

//                         <NavLink
//                             to="/engineer/history"
//                             className="engineer-nav-link"
//                         >
//                             <History size={19} />
//                             <span>Ticket History</span>
//                         </NavLink>

//                         <NavLink
//                             to="/engineer/knowledge-base"
//                             className="engineer-nav-link"
//                         >
//                             <BookOpen size={19} />
//                             <span>Knowledge Base</span>
//                         </NavLink>

//                         <NavLink
//                             to="/engineer/profile"
//                             className="engineer-nav-link"
//                         >
//                             <UserCircle size={19} />
//                             <span>My Profile</span>
//                         </NavLink>

//                     </div>
//                 </nav>

//                 <main className="engineer-content">
//                     <Outlet />
//                 </main>

//             </div>

//             {/* Footer */}
//             <footer className="portal-footer">

//                 <div className="footer-support">
//                     <Headset size={19} />
//                     <span>IT Support: </span>
//                     <span>0120-1234567 </span>
//                     <span className="footer-separator">| </span>
//                     <span>itsupport@ncl.co.in </span>
//                 </div>

//                 <div className="footer-copyright">
//                     <span>© NCL </span>
//                     <span className="footer-separator">|</span>
//                     <span>ITSM Portal</span>
//                 </div>

//                 <div className="footer-terms">
//                     <a href="#">Terms & Conditions</a>
//                 </div>

//             </footer>

//         </div>
//     );
// }

// export default EngineerLayout;


import { Outlet, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import nclLogo from '../assets/nclLogo.png';
import headerBg from '../assets/header.png';
import './EngineerLayout.css';

import {
    Headset,
    LayoutDashboard,
    Ticket,
    History,
    BookOpen,
    UserCircle
} from 'lucide-react';

function EngineerLayout() {
    const { t, i18n } = useTranslation();

    const [fontScale, setFontScale] = useState(() => {
        return Number(localStorage.getItem('engineerFontScale')) || 1;
    });

    const [highContrast, setHighContrast] = useState(() => {
        return localStorage.getItem('engineerHighContrast') === 'true';
    });

    const language = i18n.language?.startsWith('hi') ? 'hi' : 'en';

    const changeLanguage = (lang) => {
        localStorage.setItem('portalLanguage', lang);
        i18n.changeLanguage(lang);
    };

    const decreaseFont = () => {
        const newSize = Math.max(0.7, fontScale - 0.15);
        setFontScale(newSize);
        localStorage.setItem('engineerFontScale', newSize);
    };

    const resetFont = () => {
        setFontScale(1);
        localStorage.setItem('engineerFontScale', 1);
    };

    const increaseFont = () => {
        const newSize = Math.min(1.4, fontScale + 0.15);
        setFontScale(newSize);
        localStorage.setItem('engineerFontScale', newSize);
    };

    const toggleContrast = () => {
        const newValue = !highContrast;
        setHighContrast(newValue);
        localStorage.setItem('engineerHighContrast', newValue);
    };

    return (
        <div
            className={`engineer-dashboard ${highContrast ? 'high-contrast' : ''}`}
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
                        <button className="minus" onClick={decreaseFont}>
                            A-
                        </button>

                        <button className="normal" onClick={resetFont}>
                            A
                        </button>

                        <button className="plus" onClick={increaseFont}>
                            A+
                        </button>

                        <button
                            className="contrast-btn"
                            onClick={toggleContrast}
                            aria-label={t('engineer.layout.toggleContrast')}
                            aria-pressed={highContrast}
                        >
                            ◐
                        </button>
                    </div>

                    <div className="language-controls">
                        <button
                            className={language === 'hi' ? 'active' : ''}
                            onClick={() => changeLanguage('hi')}
                        >
                            हिन्दी
                        </button>

                        <span>|</span>

                        <button
                            className={language === 'en' ? 'active' : ''}
                            onClick={() => changeLanguage('en')}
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
                        className="notification-icon"
                        aria-label={t('engineer.layout.notifications')}
                    >
                        <span className="notification-dot"></span>
                        <span>🔔</span>
                    </button>

                    <button
                        className="help-icon"
                        aria-label={t('engineer.layout.help')}
                    >
                        ?
                    </button>

                    <div className="profile-divider"></div>

                    <div className="engineer-profile">
                        <div className="profile-avatar">E</div>

                        <div className="profile-details">
                            <h3>Technical Engineer</h3>
                            <p>{t('engineer.layout.itDepartment')}</p>
                        </div>

                        <button className="profile-dropdown">⌄</button>
                    </div>
                </div>
            </header>

            {/* Engineer Sidebar and Page Content */}
            <div className="engineer-layout">

                <nav className="engineer-sidebar">
                    <div className="engineer-nav-bar">

                        <NavLink
                            to="/engineer"
                            end
                            className="engineer-nav-link"
                        >
                            <LayoutDashboard size={19} />
                            <span>{t('engineer.layout.dashboard')}</span>
                        </NavLink>

                        <NavLink
                            to="/engineer/tickets"
                            className="engineer-nav-link"
                        >
                            <Ticket size={19} />
                            <span>{t('engineer.layout.myAssignedTickets')}</span>
                        </NavLink>

                        <NavLink
                            to="/engineer/history"
                            className="engineer-nav-link"
                        >
                            <History size={19} />
                            <span>{t('engineer.layout.ticketHistory')}</span>
                        </NavLink>

                        <NavLink
                            to="/engineer/knowledge-base"
                            className="engineer-nav-link"
                        >
                            <BookOpen size={19} />
                            <span>{t('engineer.layout.knowledgeBase')}</span>
                        </NavLink>

                        <NavLink
                            to="/engineer/profile"
                            className="engineer-nav-link"
                        >
                            <UserCircle size={19} />
                            <span>{t('engineer.layout.myProfile')}</span>
                        </NavLink>

                    </div>
                </nav>

                <main className="engineer-content">
                    <Outlet />
                </main>

            </div>

            {/* Footer */}
            <footer className="portal-footer">

                <div className="footer-support">
                    <Headset size={19} />
                    <span>{t('engineer.layout.itSupport')}: </span>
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
                    <a href="#">{t('engineer.layout.termsAndConditions')}</a>
                </div>

            </footer>

        </div>
    );
}

export default EngineerLayout;
