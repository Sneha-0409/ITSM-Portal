import { createContext, useContext, useEffect, useState } from 'react';

const AdminDataContext = createContext();

const getSavedData = () => {
    try {
        const savedData = localStorage.getItem('adminDashboardData');

        return savedData ? JSON.parse(savedData) : null;
    } catch (error) {
        console.error('Error loading saved admin data:', error);
        return null;
    }
};

const initialEngineers = [
    {
        id: 'ENG-001',
        name: 'Amit Verma',
        eid: '094672',
        email: 'amit.verma@ncl.co.in',
        department: 'IT Department',
        specialization: 'Hardware',
        assignedTickets: 3,
        availability: 'Available'
    },
    {
        id: 'ENG-002',
        name: 'Priya Singh',
        eid: '094673',
        email: 'priya.singh@ncl.co.in',
        department: 'IT Department',
        specialization: 'Software',
        assignedTickets: 2,
        availability: 'Available'
    },
    {
        id: 'ENG-003',
        name: 'Rahul Kumar',
        eid: '094676',
        email: 'rahul.kumar@ncl.co.in',
        department: 'IT Department',
        specialization: 'Network',
        assignedTickets: 1,
        availability: 'On Leave'
    },
    {
        id: 'ENG-004',
        name: 'Neha Sharma',
        eid: '094677',
        email: 'neha.sharma@ncl.co.in',
        department: 'IT Department',
        specialization: 'Hardware',
        assignedTickets: 0,
        availability: 'Available'
    },
    {
        id: 'ENG-005',
        name: 'Rohit Verma',
        eid: '094678',
        email: 'rohit.verma@ncl.co.in',
        department: 'IT Department',
        specialization: 'Software',
        assignedTickets: 2,
        availability: 'On Leave'
    }
];

const initialTickets = [
    {
        id: 'INC-1025',
        subject: 'Network connectivity issue',
        category: 'Network',
        priority: 'High',
        status: 'In Progress',
        engineer: 'Amit Verma',
        createdOn: '15/12/2026',
        createdAt: '2026-12-15T10:30:00'
    },
    {
        id: 'INC-1026',
        subject: 'Printer not working',
        category: 'Hardware',
        priority: 'Medium',
        status: 'Resolved',
        engineer: 'Amit Verma',
        createdOn: '12/12/2026',
        createdAt: '2026-12-12T09:15:00',
        resolvedAt: '2026-12-12T15:00:00'
    },
    {
        id: 'INC-1027',
        subject: 'Email access issue',
        category: 'Software',
        priority: 'Critical',
        status: 'In Progress',
        engineer: 'Priya Singh',
        createdOn: '17/12/2026',
        createdAt: '2026-12-17T11:45:00'
    },
    {
        id: 'INC-1028',
        subject: 'Keyboard not working',
        category: 'Hardware',
        priority: 'Medium',
        status: 'Open',
        engineer: '',
        createdOn: '22/12/2026',
        createdAt: '2026-12-22T10:00:00'
    },
    {
        id: 'INC-1029',
        subject: 'System running slowly',
        category: 'Software',
        priority: 'High',
        status: 'Open',
        engineer: '',
        createdOn: '22/12/2026',
        createdAt: '2026-12-22T11:30:00'
    }
];

export function AdminDataProvider({ children }) {
    const [engineers, setEngineers] = useState(() => {
        const savedData = getSavedData();
        return savedData?.engineers ?? initialEngineers;
    });

    const [tickets, setTickets] = useState(() => {
        const savedData = getSavedData();
        return savedData?.tickets ?? initialTickets;
    });

    const [assignmentHistory, setAssignmentHistory] = useState(() => {
        const savedData = getSavedData();

        // Load existing assignment history if available
        if (savedData?.assignmentHistory) {
            return savedData.assignmentHistory;
        }

        // Create baseline records for tickets already assigned
        const existingTickets = savedData?.tickets ?? initialTickets;

        return existingTickets
            .filter((ticket) => ticket.engineer)
            .map((ticket) => ({
                id: `${ticket.id}-${ticket.engineer}`,
                ticketId: ticket.id,
                engineer: ticket.engineer,
                assignedAt: null,
                unassignedAt: null,
                reassignedTo: null,
                assignmentStatus: 'Current'
            }));
    });

    // Save data whenever tickets or engineers change
    useEffect(() => {
        const dataToSave = {
            engineers,
            tickets,
            assignmentHistory
        };

        localStorage.setItem(
            'adminDashboardData',
            JSON.stringify(dataToSave)
        );
    }, [engineers, tickets, assignmentHistory]);

    return (
        <AdminDataContext.Provider
            value={{
                engineers,
                setEngineers,
                tickets,
                setTickets,
                assignmentHistory,
                setAssignmentHistory
            }}
        >
            {children}
        </AdminDataContext.Provider>
    );
}

export function useAdminData() {
    return useContext(AdminDataContext);
}