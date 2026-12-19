export const tickets = [
    {
        id: 'INC-1025',
        subject: 'Network connectivity issue',
        category: 'Network',
        priority: 'High',
        status: 'Open',
        createdOn: '2026-12-15',
        description: 'Unable to connect to the office network. Internet connectivity is unavailable on my workstation.',
        activity: [
            {
                action: 'Ticket Created',
                date: '2026-12-15',
                time: '10:30 AM',
                description: 'Your ticket has been successfully submitted.'
            },
            {
                action: 'Ticket Assigned',
                date: '2026-12-15',
                time: '11:15 AM',
                description: 'Your ticket has been assigned to the Network Support Team.'
            }
        ],
        assignedTo: 'Amit Verma',
        assignedTeam: 'Hardware Support Team',
    },
    {
        id: 'INC-1026',
        subject: 'Printer not working',
        category: 'Hardware',
        priority: 'Medium',
        status: 'Resolved',
        createdOn: '2026-12-12',
        description: 'The office printer is not responding to print commands. Multiple attempts to print documents have failed, and the printer is displaying an error message. Requesting technical assistance to restore printer functionality.',
        activity: [
            {
                action: 'Ticket Created',
                date: '2026-12-12',
                time: '09:45 AM',
                description: 'Your ticket has been successfully submitted.'
            },
            {
                action: 'Ticket Assigned',
                date: '2026-12-12',
                time: '10:20 AM',
                description: 'Your ticket has been assigned to the Hardware Support Team.'
            },
            {
                action: 'Ticket Resolved',
                date: '2026-12-13',
                time: '02:30 PM',
                description: 'The printer issue has been resolved after technical inspection.'
            }
        ],
        assignedTo: 'Amit Verma',
        assignedTeam: 'Hardware Support Team',

    },
    {
        id: 'INC-1027',
        subject: 'Email access issue',
        category: 'Software',
        priority: 'Critical',
        status: 'In Progress',
        createdOn: '2026-12-17',
        description: 'Unable to access the official email account using the provided credentials. The login process repeatedly fails despite entering the correct password. Requesting assistance to restore email access.',
        activity: [
            {
                action: 'Ticket Created',
                date: '2026-12-17',
                time: '11:00 AM',
                description: 'Your ticket has been successfully submitted.'
            },
            {
                action: 'Ticket Assigned',
                date: '2026-12-17',
                time: '11:40 AM',
                description: 'Your ticket has been assigned to the Software Support Team.'
            },
            {
                action: 'Work in Progress',
                date: '2026-12-17',
                time: '12:15 PM',
                description: 'The technical engineer is investigating the email authentication issue.'
            }
        ],
        assignedTo: 'Priya Singh',
        assignedTeam: 'Software Support Team',
    }
];