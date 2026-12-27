
import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext(null);

const translations = {
    en: {
        // Common portal
        portalTitle: 'IT Service Management System',
        itSupport: 'IT Support:',
        terms: 'Terms & Conditions',
        subsidiary: 'A Subsidiary of Coal India Limited',
        dashboard: 'Dashboard',
        knowledgeBase: 'Knowledge Base',
        announcements: 'Announcements',
        helpSupport: 'Help & Support',

        // Employee
        myTickets: 'My Tickets',
        createRequest: 'Create Request',
        myAssets: 'My Assets',

        // Admin
        allTickets: 'All Tickets',
        userManagement: 'User Management',
        technicalEngineers: 'Technical Engineers',
        slaManagement: 'SLA Management',
        auditLogs: 'Audit Logs',
        settings: 'Settings',

        // Engineer
        myAssignedTickets: 'My Assigned Tickets',
        ticketHistory: 'Ticket History',
        myProfile: 'My Profile',

        // Common roles
        employee: 'Employee',
        administrator: 'Administrator',
        technicalEngineer: 'Technical Engineer',
        itDepartment: 'IT Department',

        // Employee Dashboard
        employeeDashboard: 'Employee Dashboard',
        welcomeBack: 'Welcome Back',
        myRecentTickets: 'My Recent Tickets',
        viewAllTickets: 'View All Tickets',
        ticketId: 'Ticket ID',
        subject: 'Subject',
        category: 'Category',
        status: 'Status',
        lastUpdated: 'Last Updated',
        noTicketsCreated: 'No tickets were created on this date.',
        exploreITServices: 'Explore IT Services',
        raiseServiceRequests: 'Raise Service Requests',
        submitITRequests: 'Submit requests for IT services and requirements.',
        reportITIssues: 'Report IT Issues',
        reportTechnicalProblems: 'Report technical problems and track their resolution.',
        manageITAssets: 'Manage IT Assets',
        viewAssignedAssets: 'View your assigned IT assets and their details.',
        knowledgeAndSupport: 'Knowledge & Support',
        exploreFAQs: 'Explore FAQs, troubleshooting guides and support.',
        resetDate: 'Reset Date',
        open: 'Open',
        inProgress: 'In Progress',
        awaitingConfirmation: 'Awaiting Confirmation',
        hardware: 'Hardware',
        software: 'Software',
        others: 'Others',
    },

    hi: {
        // Common portal
        portalTitle: 'IT Service Management System',
        itSupport: 'आईटी सहायता:',
        terms: 'नियम और शर्तें',
        subsidiary: 'कोल इंडिया लिमिटेड की सहायक कंपनी',
        dashboard: 'डैशबोर्ड',
        knowledgeBase: 'ज्ञान केंद्र',
        announcements: 'घोषणाएँ',
        helpSupport: 'सहायता और समर्थन',

        // Employee
        myTickets: 'मेरे टिकट',
        createRequest: 'अनुरोध बनाएँ',
        myAssets: 'मेरी संपत्तियाँ',

        // Admin
        allTickets: 'सभी टिकट',
        userManagement: 'उपयोगकर्ता प्रबंधन',
        technicalEngineers: 'तकनीकी इंजीनियर',
        slaManagement: 'SLA प्रबंधन',
        auditLogs: 'ऑडिट लॉग',
        settings: 'सेटिंग्स',

        // Engineer
        myAssignedTickets: 'मुझे सौंपे गए टिकट',
        ticketHistory: 'टिकट इतिहास',
        myProfile: 'मेरी प्रोफ़ाइल',

        // Common roles
        employee: 'कर्मचारी',
        administrator: 'प्रशासक',
        technicalEngineer: 'तकनीकी इंजीनियर',
        itDepartment: 'आईटी विभाग',

        // Employee Dashboard
        employeeDashboard: 'कर्मचारी डैशबोर्ड',
        welcomeBack: 'वापसी पर आपका स्वागत है',
        myRecentTickets: 'मेरे हाल के टिकट',
        viewAllTickets: 'सभी टिकट देखें',
        ticketId: 'टिकट आईडी',
        subject: 'विषय',
        category: 'श्रेणी',
        status: 'स्थिति',
        lastUpdated: 'अंतिम अपडेट',
        noTicketsCreated: 'इस तारीख को कोई टिकट नहीं बनाया गया।',
        exploreITServices: 'आईटी सेवाएँ देखें',
        raiseServiceRequests: 'सेवा अनुरोध दर्ज करें',
        submitITRequests: 'आईटी सेवाओं और आवश्यकताओं के लिए अनुरोध भेजें।',
        reportITIssues: 'आईटी समस्याओं की रिपोर्ट करें',
        reportTechnicalProblems: 'तकनीकी समस्याओं की रिपोर्ट करें और उनके समाधान को ट्रैक करें।',
        manageITAssets: 'आईटी संपत्तियों का प्रबंधन करें',
        viewAssignedAssets: 'अपनी आवंटित आईटी संपत्तियों और उनका विवरण देखें।',
        knowledgeAndSupport: 'ज्ञान और सहायता',
        exploreFAQs: 'अक्सर पूछे जाने वाले प्रश्न, समस्या निवारण गाइड और सहायता देखें।',
        resetDate: 'तारीख रीसेट करें',
        open: 'खुला',
        inProgress: 'प्रगति पर',
        awaitingConfirmation: 'पुष्टि की प्रतीक्षा में',
        hardware: 'हार्डवेयर',
        software: 'सॉफ्टवेयर',
        others: 'अन्य',
    }
};

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('portalLanguage') || 'en';
    });

    const changeLanguage = (lang) => {
        if (lang !== 'en' && lang !== 'hi') return;

        setLanguage(lang);
        localStorage.setItem('portalLanguage', lang);
    };

    const t = (key) => {
        return translations[language]?.[key] || translations.en[key] || key;
    };

    return (
        <LanguageContext.Provider
            value={{ language, changeLanguage, t }}
        >
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            'useLanguage must be used inside LanguageProvider'
        );
    }

    return context;
}
