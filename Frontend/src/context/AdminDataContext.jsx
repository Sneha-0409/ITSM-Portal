
// import { createContext, useContext, useEffect, useState } from 'react';
// import axios from 'axios';
// import { tickets as ticketDetails } from '../data/tickets.js';
// import { mockUsers } from '../data/mockUsers.js';

// const API_URL = 'http://localhost:3000/api';

// // Convert backend ticket data into the format used by the dashboards.
// const formatBackendTicket = (ticket) => {
//     const statusMap = {
//         OPEN: 'Open',
//         ASSIGNED: 'Assigned',
//         IN_PROGRESS: 'In Progress',
//         ON_HOLD: 'On Hold',
//         RESOLVED: 'Resolved',
//         CLOSED: 'Closed',
//         REOPENED: 'Reopened'
//     };

//     return {
//         id: ticket.id, // Keep the database UUID for API requests.
//         ticketNumber: ticket.ticketNumber,
//         subject: ticket.subject,
//         description: ticket.description,

//         category:
//             ticket.category.charAt(0) +
//             ticket.category.slice(1).toLowerCase(),

//         priority:
//             ticket.priority.charAt(0) +
//             ticket.priority.slice(1).toLowerCase(),

//         status: statusMap[ticket.status] || ticket.status,

//         impact: ticket.impact,
//         urgency: ticket.urgency,

//         employeeEid: ticket.createdBy?.employeeId || '',
//         employeeName: ticket.createdBy?.name || '',
//         employeeEmail: ticket.createdBy?.email || '',

//         engineer: ticket.assignedTo?.name || '',
//         engineerId: ticket.assignedTo?.id || null,

//         createdAt: ticket.createdAt,
//         createdOn: ticket.createdAt
//             ? new Date(ticket.createdAt).toLocaleDateString('en-GB')
//             : '',

//         assignedAt: ticket.assignedAt,
//         resolvedAt: ticket.resolvedAt,
//         closedAt: ticket.closedAt,

//         dueAt: ticket.dueAt,
//         slaBreached: ticket.slaBreached || false,
//         slaBreachedAt: ticket.slaBreachedAt,

//         slaPolicy: ticket.slaPolicy || null,
//         activity: [],
//         internalRemarks: []
//     };
// };

// const AdminDataContext = createContext();

// const getSavedData = () => {
//     try {
//         const savedData = localStorage.getItem('adminDashboardData');
//         return savedData ? JSON.parse(savedData) : null;
//     } catch (error) {
//         console.error('Error loading saved admin data:', error);
//         return null;
//     }
// };

// const mergeTicketDetails = (ticketList) => {
//     return ticketList.map((ticket) => {
//         const originalTicket = ticketDetails.find(
//             (item) => item.id === ticket.id
//         );

//         return {
//             ...originalTicket,
//             ...ticket,

//             description:
//                 ticket.description ??
//                 originalTicket?.description ??
//                 '',

//             activity:
//                 ticket.activity ??
//                 originalTicket?.activity ??
//                 []
//         };
//     });
// };

// const createActivityEntry = (action, description, timestamp) => {
//     const date = new Date(timestamp);

//     return {
//         action,
//         date: date.toLocaleDateString('en-GB'),
//         time: date.toLocaleTimeString('en-IN', {
//             hour: '2-digit',
//             minute: '2-digit',
//             hour12: true
//         }),
//         description
//     };
// };

// const initialEngineers = [
//     {
//         id: 'ENG-001',
//         name: 'Amit Verma',
//         eid: '094674',
//         email: 'amit.verma@ncl.co.in',
//         department: 'Systems Department',
//         specialization: 'Hardware',
//         assignedTickets: 3,
//         availability: 'Available'
//     },
//     {
//         id: 'ENG-002',
//         name: 'Priya Singh',
//         eid: '094673',
//         email: 'priya.singh@ncl.co.in',
//         department: 'Systems Department',
//         specialization: 'Software',
//         assignedTickets: 2,
//         availability: 'Available'
//     },
//     {
//         id: 'ENG-003',
//         name: 'Rahul Kumar',
//         eid: '094676',
//         email: 'rahul.kumar@ncl.co.in',
//         department: 'Systems Department',
//         specialization: 'Network',
//         assignedTickets: 1,
//         availability: 'On Leave'
//     },
//     {
//         id: 'ENG-004',
//         name: 'Neha Sharma',
//         eid: '094677',
//         email: 'neha.sharma@ncl.co.in',
//         department: 'Systems Department',
//         specialization: 'Hardware',
//         assignedTickets: 0,
//         availability: 'Available'
//     },
//     {
//         id: 'ENG-005',
//         name: 'Rohit Verma',
//         eid: '094678',
//         email: 'rohit.verma@ncl.co.in',
//         department: 'Systems Department',
//         specialization: 'Software',
//         assignedTickets: 2,
//         availability: 'On Leave'
//     }
// ];

// const initialUsers = (() => {
//     const userMap = new Map();

//     mockUsers.forEach((user) => {
//         userMap.set(user.eid, {
//             id: `USR-${user.eid}`,
//             name: user.name,
//             eid: user.eid,
//             email: user.email,
//             department: user.role === 'Admin'
//                 ? 'IT Department'
//                 : 'Not Specified',
//             role: user.role,
//             lastLogin: null,
//             accessEnabled: true
//         });
//     });

//     initialEngineers.forEach((engineer) => {
//         userMap.set(engineer.eid, {
//             id: `USR-${engineer.id}`,
//             name: engineer.name,
//             eid: engineer.eid,
//             email: engineer.email,
//             department: engineer.department,
//             role: 'Technical Engineer',
//             lastLogin: null,
//             accessEnabled: true
//         });
//     });

//     return Array.from(userMap.values());
// })();

// const initialTickets = [
//     {
//         id: 'INC-1025',
//         subject: 'Network connectivity issue',
//         category: 'Network',
//         priority: 'High',
//         status: 'In Progress',
//         engineer: 'Amit Verma',
//         createdOn: '15/12/2026',
//         createdAt: '2026-12-15T10:30:00',
//         assignedAt: null
//     },
//     {
//         id: 'INC-1026',
//         subject: 'Printer not working',
//         category: 'Hardware',
//         priority: 'Medium',
//         status: 'Resolved',
//         engineer: 'Amit Verma',
//         createdOn: '12/12/2026',
//         createdAt: '2026-12-12T09:15:00',
//         resolvedAt: '2026-12-12T15:00:00',
//         assignedAt: null
//     },
//     {
//         id: 'INC-1027',
//         subject: 'Email access issue',
//         category: 'Software',
//         priority: 'Critical',
//         status: 'In Progress',
//         engineer: 'Priya Singh',
//         createdOn: '17/12/2026',
//         createdAt: '2026-12-17T11:45:00',
//         assignedAt: null
//     },
//     {
//         id: 'INC-1028',
//         subject: 'Keyboard not working',
//         category: 'Hardware',
//         priority: 'Medium',
//         status: 'Open',
//         engineer: '',
//         createdOn: '22/12/2026',
//         createdAt: '2026-12-22T10:00:00',
//         assignedAt: null
//     },
//     {
//         id: 'INC-1029',
//         subject: 'System running slowly',
//         category: 'Software',
//         priority: 'High',
//         status: 'Open',
//         engineer: '',
//         createdOn: '22/12/2026',
//         createdAt: '2026-12-22T11:30:00',
//         assignedAt: null
//     }
// ];

// export function AdminDataProvider({ children }) {
//     const [users, setUsers] = useState(() => {
//         const savedData = getSavedData();

//         const savedUsers = savedData?.users ?? [];

//         return initialUsers.map((user) => {
//             const existingUser = savedUsers.find(
//                 (saved) => saved.email === user.email
//             );

//             return existingUser
//                 ? {
//                     ...user,
//                     lastLogin: existingUser.lastLogin ?? null,
//                     accessEnabled: existingUser.accessEnabled ?? true
//                 }
//                 : user;
//         });
//     });
//     const [engineers, setEngineers] = useState(() => {
//         const savedData = getSavedData();
//         return savedData?.engineers ?? initialEngineers;
//     });

//     const [tickets, setTickets] = useState(() => {
//         const savedData = getSavedData();

//         const existingTickets = savedData?.tickets ?? initialTickets;

//         // Restore descriptions and activity for saved tickets.
//         const enrichedTickets = mergeTicketDetails(existingTickets);

//         // Ensure unassigned tickets never retain an assignment date.
//         return enrichedTickets.map((ticket) => ({
//             ...ticket,
//             assignedAt: ticket.engineer
//                 ? ticket.assignedAt ?? null
//                 : null
//         }));
//     });

//     const [assignmentHistory, setAssignmentHistory] = useState(() => {
//         const savedData = getSavedData();

//         if (savedData?.assignmentHistory) {
//             return savedData.assignmentHistory;
//         }

//         // Create baseline records for tickets already assigned.
//         // Do not invent dates for older assignments.
//         const existingTickets = savedData?.tickets ?? initialTickets;

//         return existingTickets
//             .filter((ticket) => ticket.engineer)
//             .map((ticket) => ({
//                 id: `${ticket.id}-${ticket.engineer}`,
//                 ticketId: ticket.id,
//                 engineer: ticket.engineer,
//                 assignedAt: ticket.assignedAt ?? null,
//                 unassignedAt: null,
//                 reassignedTo: null,
//                 assignmentStatus: 'Current'
//             }));
//     });

//     // Update the last login date of an existing user.
//     const updateUserLastLogin = (eid) => {
//         const timestamp = new Date().toISOString();

//         setUsers((previousUsers) =>
//             previousUsers.map((user) =>
//                 user.eid === eid
//                     ? { ...user, lastLogin: timestamp }
//                     : user
//             )
//         );
//     };

//     // Create a new ticket submitted by an employee.
//     const createTicket = (ticketData) => {
//         const now = new Date();
//         const timestamp = now.toISOString();

//         // Generate the next ticket ID using the highest existing ID.
//         const highestTicketNumber = tickets.reduce((highest, ticket) => {
//             const ticketNumber = Number(ticket.id.replace('INC-', ''));
//             return Math.max(highest, ticketNumber);
//         }, 1024);

//         const ticketNumber = highestTicketNumber + 1;
//         const ticketId = `INC-${ticketNumber}`;

//         const newActivity = createActivityEntry(
//             'Ticket Created',
//             'Ticket submitted by employee.',
//             timestamp
//         );

//         const newTicket = {
//             id: ticketId,
//             requestType: ticketData.requestType,
//             subject: ticketData.subject,
//             description: ticketData.description,
//             category: ticketData.category,
//             priority: ticketData.priority,

//             employeeEid: ticketData.employeeEid,
//             employeeName: ticketData.employeeName,
//             employeeEmail: ticketData.employeeEmail,

//             status: 'Open',
//             engineer: '',
//             assignedAt: null,

//             createdAt: timestamp,
//             createdOn: now.toLocaleDateString('en-GB'),

//             attachmentName: ticketData.attachmentName || null,

//             activity: [newActivity]
//         };

//         setTickets((previousTickets) => [
//             ...previousTickets,
//             newTicket
//         ]);

//         return ticketId;
//     };

//     // Assign or reassign a ticket to an engineer.
//     const assignTicket = (ticketId, engineerName) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket || !engineerName) return false;

//         const selectedEngineer = engineers.find(
//             (engineer) => engineer.name === engineerName
//         );

//         if (!selectedEngineer || selectedEngineer.availability !== 'Available') {
//             return false;
//         }

//         // Prevent unnecessary duplicate assignments.
//         if (ticket.engineer === engineerName) {
//             return false;
//         }

//         const now = new Date().toISOString();
//         const previousEngineer = ticket.engineer;

//         setAssignmentHistory((previousHistory) => {
//             // Mark the previous assignment as reassigned.
//             const updatedHistory = previousHistory.map((entry) => {
//                 if (
//                     entry.ticketId === ticketId &&
//                     entry.assignmentStatus === 'Current'
//                 ) {
//                     return {
//                         ...entry,
//                         unassignedAt: now,
//                         reassignedTo: engineerName,
//                         assignmentStatus: 'Reassigned'
//                     };
//                 }

//                 return entry;
//             });

//             // Add a new current assignment record.
//             return [
//                 ...updatedHistory,
//                 {
//                     id: `${ticketId}-${Date.now()}`,
//                     ticketId,
//                     engineer: engineerName,
//                     previousEngineer: previousEngineer || null,
//                     assignedAt: now,
//                     unassignedAt: null,
//                     reassignedTo: null,
//                     assignmentStatus: 'Current'
//                 }
//             ];
//         });

//         setTickets((previousTickets) =>
//             previousTickets.map((item) => {
//                 if (item.id !== ticketId) return item;

//                 const isReassignment = Boolean(item.engineer);

//                 const newActivity = createActivityEntry(
//                     isReassignment ? 'Ticket Reassigned' : 'Ticket Assigned',
//                     isReassignment
//                         ? `Ticket reassigned from ${item.engineer} to ${engineerName}.`
//                         : `Ticket assigned to ${engineerName}.`,
//                     now
//                 );

//                 return {
//                     ...item,
//                     engineer: engineerName,
//                     assignedAt: now,
//                     status:
//                         item.status === 'Open' || item.status === 'Reopened'
//                             ? 'In Progress'
//                             : item.status,
//                     activity: [...(item.activity || []), newActivity]
//                 };
//             })
//         );

//         return true;
//     };

//     // Remove an engineer from a ticket.
//     const unassignTicket = (ticketId) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket || !ticket.engineer) return false;

//         const now = new Date().toISOString();

//         setAssignmentHistory((previousHistory) =>
//             previousHistory.map((entry) => {
//                 if (
//                     entry.ticketId === ticketId &&
//                     entry.assignmentStatus === 'Current'
//                 ) {
//                     return {
//                         ...entry,
//                         unassignedAt: now,
//                         reassignedTo: null,
//                         assignmentStatus: 'Unassigned'
//                     };
//                 }

//                 return entry;
//             })
//         );

//         setTickets((previousTickets) =>
//             previousTickets.map((item) => {
//                 if (item.id !== ticketId) return item;

//                 const newActivity = createActivityEntry(
//                     'Ticket Unassigned',
//                     `Ticket unassigned from ${item.engineer}.`,
//                     now
//                 );

//                 return {
//                     ...item,
//                     engineer: '',
//                     assignedAt: null,
//                     status: item.status === 'In Progress' ? 'Open' : item.status,
//                     activity: [...(item.activity || []), newActivity]
//                 };
//             })
//         );

//         return true;
//     };

//     // Mark a ticket as resolved by the assigned engineer.
//     const resolveTicket = (ticketId, engineerName, resolutionNote) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket) return false;

//         // Only the currently assigned engineer can resolve the ticket.
//         if (ticket.engineer !== engineerName) return false;

//         // Prevent resolving an already resolved or closed ticket.
//         if (ticket.status !== 'In Progress') {
//             return false;
//         }

//         if (!resolutionNote.trim()) return false;

//         const now = new Date().toISOString();

//         const newActivity = createActivityEntry(
//             'Ticket Resolved',
//             `Resolved by ${engineerName}. Resolution: ${resolutionNote.trim()}`,
//             now
//         );

//         setTickets((previousTickets) =>
//             previousTickets.map((item) =>
//                 item.id === ticketId
//                     ? {
//                         ...item,
//                         status: 'Awaiting Confirmation',
//                         resolvedAt: now,
//                         resolvedBy: engineerName,
//                         resolutionNote: resolutionNote.trim(),
//                         activity: [
//                             ...(item.activity || []),
//                             newActivity
//                         ]
//                     }
//                     : item
//             )
//         );

//         return true;
//     };

//     // Add an internal remark to a ticket (Admin only).
//     const addInternalRemark = (ticketId, adminName, remark) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket) return false;

//         if (
//             typeof remark !== 'string' ||
//             !remark.trim() ||
//             !adminName
//         ) {
//             return false;
//         }

//         const now = new Date().toISOString();

//         const newRemark = {
//             action: 'Internal Admin Remark',
//             description: remark.trim(),
//             author: adminName,
//             timestamp: now,
//             date: new Date(now).toLocaleDateString('en-GB'),
//             time: new Date(now).toLocaleTimeString('en-IN', {
//                 hour: '2-digit',
//                 minute: '2-digit',
//                 hour12: true
//             }),
//             visibility: 'internal'
//         };

//         setTickets((previousTickets) =>
//             previousTickets.map((item) =>
//                 item.id === ticketId
//                     ? {
//                         ...item,
//                         internalRemarks: [
//                             ...(item.internalRemarks || []),
//                             newRemark
//                         ]
//                     }
//                     : item
//             )
//         );

//         return true;
//     };

//     // Edit an existing internal remark.
//     // Edit an existing internal remark.
//     const editInternalRemark = (ticketId, remarkTimestamp, updatedText) => {
//         if (!updatedText.trim()) return false;

//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket) return false;

//         const remarkExists = ticket.internalRemarks?.some(
//             (remark) => remark.timestamp === remarkTimestamp
//         );

//         if (!remarkExists) return false;

//         const updatedTimestamp = new Date().toISOString();

//         setTickets((previousTickets) =>
//             previousTickets.map((item) =>
//                 item.id === ticketId
//                     ? {
//                         ...item,
//                         internalRemarks: item.internalRemarks.map((remark) =>
//                             remark.timestamp === remarkTimestamp
//                                 ? {
//                                     ...remark,
//                                     description: updatedText.trim(),
//                                     timestamp: updatedTimestamp,
//                                     edited: true
//                                 }
//                                 : remark
//                         )
//                     }
//                     : item
//             )
//         );

//         return true;
//     };


//     // Delete an internal remark.
//     const deleteInternalRemark = (ticketId, remarkTimestamp) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket) return false;

//         const remarkExists = ticket.internalRemarks?.some(
//             (remark) => remark.timestamp === remarkTimestamp
//         );

//         if (!remarkExists) return false;

//         setTickets((previousTickets) =>
//             previousTickets.map((item) =>
//                 item.id === ticketId
//                     ? {
//                         ...item,
//                         internalRemarks: item.internalRemarks.filter(
//                             (remark) => remark.timestamp !== remarkTimestamp
//                         )
//                     }
//                     : item
//             )
//         );

//         return true;
//     };

//     // Employee cancels a ticket that is no longer required.
//     const cancelTicket = (ticketId, employeeEid) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         // Verify that the ticket belongs to the logged-in employee.
//         if (!ticket || ticket.employeeEid !== employeeEid) {
//             return false;
//         }

//         // Only eligible tickets can be cancelled.
//         const cancellableStatuses = [
//             'Open',
//             'In Progress',
//             'Reopened'
//         ];

//         if (!cancellableStatuses.includes(ticket.status)) {
//             return false;
//         }

//         const now = new Date().toISOString();

//         const newActivity = createActivityEntry(
//             'Ticket Cancelled',
//             'Employee cancelled the request because assistance was no longer required.',
//             now
//         );

//         // Preserve the ticket and update its status and activity.
//         setTickets((previousTickets) =>
//             previousTickets.map((item) =>
//                 item.id === ticketId
//                     ? {
//                         ...item,
//                         status: 'Cancelled',
//                         cancelledAt: now,
//                         cancelledBy: 'Employee',
//                         activity: [
//                             ...(item.activity || []),
//                             newActivity
//                         ]
//                     }
//                     : item
//             )
//         );

//         // Close the current assignment record, while preserving its history.
//         setAssignmentHistory((previousHistory) =>
//             previousHistory.map((record) =>
//                 record.ticketId === ticketId &&
//                     record.assignmentStatus === 'Current'
//                     ? {
//                         ...record,
//                         unassignedAt: now,
//                         reassignedTo: null,
//                         assignmentStatus: 'Cancelled'
//                     }
//                     : record
//             )
//         );

//         return true;
//     };

//     // Employee confirms that the issue has been resolved.
//     const confirmTicket = (ticketId) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket || ticket.status !== 'Awaiting Confirmation') {
//             return false;
//         }

//         const now = new Date().toISOString();

//         const newActivity = createActivityEntry(
//             'Ticket Closed',
//             'Employee confirmed that the issue has been resolved.',
//             now
//         );

//         setTickets((previousTickets) =>
//             previousTickets.map((item) =>
//                 item.id === ticketId
//                     ? {
//                         ...item,
//                         status: 'Closed',
//                         closedAt: now,
//                         closedBy: 'Employee',
//                         activity: [
//                             ...(item.activity || []),
//                             newActivity
//                         ]
//                     }
//                     : item
//             )
//         );

//         return true;
//     };

//     // Employee reopens a ticket if the issue is not resolved.
//     const reopenTicket = (ticketId, reason) => {
//         const ticket = tickets.find((item) => item.id === ticketId);

//         if (!ticket || ticket.status !== 'Awaiting Confirmation') {
//             return false;
//         }

//         if (typeof reason !== 'string' || !reason.trim()) {
//             return false;
//         }

//         const now = new Date().toISOString();

//         const newActivity = createActivityEntry(
//             'Ticket Reopened',
//             `Employee reopened the ticket. Reason: ${reason.trim()}`,
//             now
//         );

//         // Update assignment history for the previous engineer.
//         setAssignmentHistory((previousHistory) =>
//             previousHistory.map((record) =>
//                 record.ticketId === ticketId &&
//                     record.assignmentStatus === 'Current'
//                     ? {
//                         ...record,
//                         unassignedAt: now,
//                         reassignedTo: null,
//                         assignmentStatus: 'Reopened'
//                     }
//                     : record
//             )
//         );

//         setTickets((previousTickets) =>
//             previousTickets.map((item) =>
//                 item.id === ticketId
//                     ? {
//                         ...item,
//                         status: 'Reopened',
//                         previousEngineer: item.engineer,
//                         engineer: null,
//                         assignedAt: null,
//                         reopenedAt: now,
//                         reopenedBy: 'Employee',
//                         reopenReason: reason.trim(),
//                         activity: [
//                             ...(item.activity || []),
//                             newActivity
//                         ]
//                     }
//                     : item
//             )
//         );

//         return true;
//     };

//     // Persist all shared dashboard data.
//     useEffect(() => {
//         const dataToSave = {
//             users,
//             engineers,
//             tickets,
//             assignmentHistory
//         };

//         localStorage.setItem(
//             'adminDashboardData',
//             JSON.stringify(dataToSave)
//         );
//     }, [users, engineers, tickets, assignmentHistory]);

//     return (
//         <AdminDataContext.Provider
//             value={{
//                 users,
//                 setUsers,
//                 refreshTickets,
//                 updateUserLastLogin,
//                 engineers,
//                 setEngineers,
//                 tickets,
//                 setTickets,
//                 createTicket,
//                 assignmentHistory,
//                 setAssignmentHistory,
//                 assignTicket,
//                 unassignTicket,
//                 resolveTicket,
//                 addInternalRemark,
//                 editInternalRemark,
//                 deleteInternalRemark,
//                 confirmTicket,
//                 reopenTicket,
//                 cancelTicket
//             }}
//         >
//             {children}
//         </AdminDataContext.Provider>
//     );
// }

// export function useAdminData() {
//     return useContext(AdminDataContext);
// }


import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { tickets as ticketDetails } from '../data/tickets.js';
import { mockUsers } from '../data/mockUsers.js';

const API_URL = 'http://localhost:3000/api';

const formatBackendTicket = (ticket) => {
    const statusMap = {
        OPEN: 'Open',
        ASSIGNED: 'Assigned',
        IN_PROGRESS: 'In Progress',
        AWAITING_CONFIRMATION: 'Awaiting Confirmation',
        RESOLVED: 'Awaiting Confirmation',
        CLOSED: 'Closed',
        REOPENED: 'Reopened'
    };

    return {
        id: ticket.id,
        ticketNumber: ticket.ticketNumber,
        subject: ticket.subject,
        description: ticket.description,
        category: ticket.category.charAt(0) + ticket.category.slice(1).toLowerCase(),
        priority: ticket.priority.charAt(0) + ticket.priority.slice(1).toLowerCase(),
        status: statusMap[ticket.status] || ticket.status,
        impact: ticket.impact,
        urgency: ticket.urgency,
        employeeEid: ticket.createdBy?.employeeId || '',
        employeeName: ticket.createdBy?.name || '',
        employeeEmail: ticket.createdBy?.email || '',
        engineer: ticket.assignedTo?.name || '',
        engineerId: ticket.assignedTo?.id || null,
        createdAt: ticket.createdAt,
        createdOn: ticket.createdAt
            ? new Date(ticket.createdAt).toLocaleDateString('en-GB')
            : '',
        assignedAt: ticket.assignedAt,
        resolvedAt: ticket.resolvedAt,
        closedAt: ticket.closedAt,
        dueAt: ticket.dueAt,
        slaBreached: ticket.slaBreached || false,
        slaBreachedAt: ticket.slaBreachedAt,
        slaPolicy: ticket.slaPolicy || null,
        activity: [],
        internalRemarks: []
    };
};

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

const mergeTicketDetails = (ticketList) => {
    return ticketList.map((ticket) => {
        const originalTicket = ticketDetails.find(
            (item) => item.id === ticket.id
        );

        return {
            ...originalTicket,
            ...ticket,
            description:
                ticket.description ??
                originalTicket?.description ??
                '',
            activity:
                ticket.activity ??
                originalTicket?.activity ??
                []
        };
    });
};

const createActivityEntry = (action, description, timestamp) => {
    const date = new Date(timestamp);

    return {
        action,
        date: date.toLocaleDateString('en-GB'),
        time: date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }),
        description
    };
};

const initialEngineers = [
    {
        id: 'ENG-001',
        name: 'Amit Verma',
        eid: '094674',
        email: 'amit.verma@ncl.co.in',
        department: 'Systems Department',
        specialization: 'Hardware',
        assignedTickets: 3,
        availability: 'Available'
    },
    {
        id: 'ENG-002',
        name: 'Priya Singh',
        eid: '094673',
        email: 'priya.singh@ncl.co.in',
        department: 'Systems Department',
        specialization: 'Software',
        assignedTickets: 2,
        availability: 'Available'
    },
    {
        id: 'ENG-003',
        name: 'Rahul Kumar',
        eid: '094676',
        email: 'rahul.kumar@ncl.co.in',
        department: 'Systems Department',
        specialization: 'Network',
        assignedTickets: 1,
        availability: 'On Leave'
    },
    {
        id: 'ENG-004',
        name: 'Neha Sharma',
        eid: '094677',
        email: 'neha.sharma@ncl.co.in',
        department: 'Systems Department',
        specialization: 'Hardware',
        assignedTickets: 0,
        availability: 'Available'
    },
    {
        id: 'ENG-005',
        name: 'Rohit Verma',
        eid: '094678',
        email: 'rohit.verma@ncl.co.in',
        department: 'Systems Department',
        specialization: 'Software',
        assignedTickets: 2,
        availability: 'On Leave'
    }
];

const initialUsers = (() => {
    const userMap = new Map();

    mockUsers.forEach((user) => {
        userMap.set(user.eid, {
            id: `USR-${user.eid}`,
            name: user.name,
            eid: user.eid,
            email: user.email,
            department: user.role === 'Admin'
                ? 'IT Department'
                : 'Not Specified',
            role: user.role,
            lastLogin: null,
            accessEnabled: true
        });
    });

    initialEngineers.forEach((engineer) => {
        userMap.set(engineer.eid, {
            id: `USR-${engineer.id}`,
            name: engineer.name,
            eid: engineer.eid,
            email: engineer.email,
            department: engineer.department,
            role: 'Technical Engineer',
            lastLogin: null,
            accessEnabled: true
        });
    });

    return Array.from(userMap.values());
})();

const initialTickets = [
    {
        id: 'INC-1025',
        subject: 'Network connectivity issue',
        category: 'Network',
        priority: 'High',
        status: 'In Progress',
        engineer: 'Amit Verma',
        createdOn: '15/12/2026',
        createdAt: '2026-12-15T10:30:00',
        assignedAt: null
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
        resolvedAt: '2026-12-12T15:00:00',
        assignedAt: null
    },
    {
        id: 'INC-1027',
        subject: 'Email access issue',
        category: 'Software',
        priority: 'Critical',
        status: 'In Progress',
        engineer: 'Priya Singh',
        createdOn: '17/12/2026',
        createdAt: '2026-12-17T11:45:00',
        assignedAt: null
    },
    {
        id: 'INC-1028',
        subject: 'Keyboard not working',
        category: 'Hardware',
        priority: 'Medium',
        status: 'Open',
        engineer: '',
        createdOn: '22/12/2026',
        createdAt: '2026-12-22T10:00:00',
        assignedAt: null
    },
    {
        id: 'INC-1029',
        subject: 'System running slowly',
        category: 'Software',
        priority: 'High',
        status: 'Open',
        engineer: '',
        createdOn: '22/12/2026',
        createdAt: '2026-12-22T11:30:00',
        assignedAt: null
    }
];

export function AdminDataProvider({ children }) {
    const [users, setUsers] = useState(() => {
        const savedData = getSavedData();
        const savedUsers = savedData?.users ?? [];

        return initialUsers.map((user) => {
            const existingUser = savedUsers.find(
                (saved) => saved.email === user.email
            );

            return existingUser
                ? {
                    ...user,
                    lastLogin: existingUser.lastLogin ?? null,
                    accessEnabled: existingUser.accessEnabled ?? true
                }
                : user;
        });
    });

    const [engineers, setEngineers] = useState(() => {
        const savedData = getSavedData();
        return savedData?.engineers ?? initialEngineers;
    });

    const [tickets, setTickets] = useState(() => {
        const savedData = getSavedData();
        const existingTickets = savedData?.tickets ?? initialTickets;

        const enrichedTickets = mergeTicketDetails(existingTickets);

        return enrichedTickets.map((ticket) => ({
            ...ticket,
            assignedAt: ticket.engineer
                ? ticket.assignedAt ?? null
                : null
        }));
    });

    const [assignmentHistory, setAssignmentHistory] = useState(() => {
        const savedData = getSavedData();

        if (savedData?.assignmentHistory) {
            return savedData.assignmentHistory;
        }

        const existingTickets = savedData?.tickets ?? initialTickets;

        return existingTickets
            .filter((ticket) => ticket.engineer)
            .map((ticket) => ({
                id: `${ticket.id}-${ticket.engineer}`,
                ticketId: ticket.id,
                engineer: ticket.engineer,
                assignedAt: ticket.assignedAt ?? null,
                unassignedAt: null,
                reassignedTo: null,
                assignmentStatus: 'Current'
            }));
    });

    // Update the last login date of an existing user.
    const updateUserLastLogin = (eid) => {
        const timestamp = new Date().toISOString();

        setUsers((previousUsers) =>
            previousUsers.map((user) =>
                user.eid === eid
                    ? { ...user, lastLogin: timestamp }
                    : user
            )
        );
    };

    // Create a new ticket submitted by an employee.
    const createTicket = (ticketData) => {
        const now = new Date();
        const timestamp = now.toISOString();

        const highestTicketNumber = tickets.reduce((highest, ticket) => {
            const ticketNumber = Number(ticket.id.replace('INC-', ''));
            return Math.max(highest, ticketNumber);
        }, 1024);

        const ticketNumber = highestTicketNumber + 1;
        const ticketId = `INC-${ticketNumber}`;

        const newActivity = createActivityEntry(
            'Ticket Created',
            'Ticket submitted by employee.',
            timestamp
        );

        const newTicket = {
            id: ticketId,
            requestType: ticketData.requestType,
            subject: ticketData.subject,
            description: ticketData.description,
            category: ticketData.category,
            priority: ticketData.priority,
            employeeEid: ticketData.employeeEid,
            employeeName: ticketData.employeeName,
            employeeEmail: ticketData.employeeEmail,
            status: 'Open',
            engineer: '',
            assignedAt: null,
            createdAt: timestamp,
            createdOn: now.toLocaleDateString('en-GB'),
            attachmentName: ticketData.attachmentName || null,
            activity: [newActivity]
        };

        setTickets((previousTickets) => [
            ...previousTickets,
            newTicket
        ]);

        return ticketId;
    };

    // Assign or reassign a ticket using the backend API.
    const assignTicket = async (ticketId, engineerId) => {
        try {
            const token = localStorage.getItem('authToken');

            if (!token) {
                console.error('No authentication token found.');
                return false;
            }

            if (!engineerId) {
                console.error('Please select an engineer.');
                return false;
            }

            await axios.patch(
                `${API_URL}/tickets/${ticketId}/assign`,
                {
                    engineerId: engineerId
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await refreshTickets();

            await fetchEngineers();

            return true;

        } catch (error) {
            console.error(
                'Ticket assignment failed:',
                error.response?.data?.message || error.message
            );

            return false;
        }
    };

    // Fetch tickets from the backend.
    const refreshTickets = async () => {
        try {
            const token = localStorage.getItem('authToken');

            if (!token) {
                console.error('No authentication token found.');
                return;
            }

            const response = await axios.get(`${API_URL}/tickets`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const formattedTickets = response.data.tickets.map(
                formatBackendTicket
            );

            setTickets(formattedTickets);
        } catch (error) {
            console.error(
                'Unable to fetch backend tickets:',
                error.response?.data?.message || error.message
            );
        }
    };

    // Fetch Technical Engineers from the backend.
    const fetchEngineers = async () => {
        try {
            const token = localStorage.getItem('authToken');

            if (!token) {
                console.error('No authentication token found.');
                return;
            }

            const response = await axios.get(`${API_URL}/users/engineers`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const formattedEngineers = response.data.engineers.map((engineer) => {
                const availabilityValue =
                    engineer.engineerProfile?.availability || 'AVAILABLE';

                return {
                    id: engineer.id,
                    name: engineer.name,
                    eid: engineer.employeeId,
                    email: engineer.email,
                    department: engineer.department || 'Systems Department',
                    designation: engineer.designation || '',
                    specialization:
                        engineer.engineerProfile?.specialization || 'General',

                    availability:
                        availabilityValue.toUpperCase() === 'AVAILABLE'
                            ? 'Available'
                            : availabilityValue
                                .toLowerCase()
                                .replaceAll('_', ' ')
                                .replace(/\b\w/g, char => char.toUpperCase()),

                    assignedTickets: 0
                };
            });

            setEngineers(formattedEngineers);

            console.log('Engineers fetched successfully:', formattedEngineers);

        } catch (error) {
            console.error(
                'Unable to fetch engineers:',
                error.response?.data?.message || error.message
            );
        }
    };

    // Load backend tickets when the provider mounts.
    useEffect(() => {
        refreshTickets();
        fetchEngineers();
    }, []);

    // Remove an engineer from a ticket.
    const unassignTicket = (ticketId) => {
        const ticket = tickets.find((item) => item.id === ticketId);

        if (!ticket || !ticket.engineer) return false;

        const now = new Date().toISOString();

        setAssignmentHistory((previousHistory) =>
            previousHistory.map((entry) => {
                if (
                    entry.ticketId === ticketId &&
                    entry.assignmentStatus === 'Current'
                ) {
                    return {
                        ...entry,
                        unassignedAt: now,
                        reassignedTo: null,
                        assignmentStatus: 'Unassigned'
                    };
                }

                return entry;
            })
        );

        setTickets((previousTickets) =>
            previousTickets.map((item) => {
                if (item.id !== ticketId) return item;

                const newActivity = createActivityEntry(
                    'Ticket Unassigned',
                    `Ticket unassigned from ${item.engineer}.`,
                    now
                );

                return {
                    ...item,
                    engineer: '',
                    assignedAt: null,
                    status: item.status === 'In Progress' ? 'Open' : item.status,
                    activity: [...(item.activity || []), newActivity]
                };
            })
        );

        return true;
    };

    // Resolve a ticket using the backend API.
    const resolveTicket = async (ticketId, engineerName, resolutionNote) => {
        try {
            if (!resolutionNote?.trim()) {
                return false;
            }

            const token = localStorage.getItem('authToken');

            if (!token) {
                console.error('No authentication token found.');
                return false;
            }

            await axios.patch(
                `${API_URL}/tickets/${ticketId}/status`,
                {
                    status: 'AWAITING_CONFIRMATION',
                    remarks: resolutionNote.trim()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await refreshTickets();

            return true;

        } catch (error) {
            console.error(
                'Unable to resolve ticket:',
                error.response?.data?.message || error.message
            );

            return false;
        }
    };

    // Add an internal remark to a ticket (Admin only).
    const addInternalRemark = (ticketId, adminName, remark) => {
        const ticket = tickets.find((item) => item.id === ticketId);

        if (!ticket) return false;

        if (
            typeof remark !== 'string' ||
            !remark.trim() ||
            !adminName
        ) {
            return false;
        }

        const now = new Date().toISOString();

        const newRemark = {
            action: 'Internal Admin Remark',
            description: remark.trim(),
            author: adminName,
            timestamp: now,
            date: new Date(now).toLocaleDateString('en-GB'),
            time: new Date(now).toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            }),
            visibility: 'internal'
        };

        setTickets((previousTickets) =>
            previousTickets.map((item) =>
                item.id === ticketId
                    ? {
                        ...item,
                        internalRemarks: [
                            ...(item.internalRemarks || []),
                            newRemark
                        ]
                    }
                    : item
            )
        );

        return true;
    };

    // Edit an existing internal remark.
    const editInternalRemark = (ticketId, remarkTimestamp, updatedText) => {
        if (!updatedText.trim()) return false;

        const ticket = tickets.find((item) => item.id === ticketId);

        if (!ticket) return false;

        const remarkExists = ticket.internalRemarks?.some(
            (remark) => remark.timestamp === remarkTimestamp
        );

        if (!remarkExists) return false;

        const updatedTimestamp = new Date().toISOString();

        setTickets((previousTickets) =>
            previousTickets.map((item) =>
                item.id === ticketId
                    ? {
                        ...item,
                        internalRemarks: item.internalRemarks.map((remark) =>
                            remark.timestamp === remarkTimestamp
                                ? {
                                    ...remark,
                                    description: updatedText.trim(),
                                    timestamp: updatedTimestamp,
                                    edited: true
                                }
                                : remark
                        )
                    }
                    : item
            )
        );

        return true;
    };

    // Delete an internal remark.
    const deleteInternalRemark = (ticketId, remarkTimestamp) => {
        const ticket = tickets.find((item) => item.id === ticketId);

        if (!ticket) return false;

        const remarkExists = ticket.internalRemarks?.some(
            (remark) => remark.timestamp === remarkTimestamp
        );

        if (!remarkExists) return false;

        setTickets((previousTickets) =>
            previousTickets.map((item) =>
                item.id === ticketId
                    ? {
                        ...item,
                        internalRemarks: item.internalRemarks.filter(
                            (remark) => remark.timestamp !== remarkTimestamp
                        )
                    }
                    : item
            )
        );

        return true;
    };

    // Employee cancels a ticket that is no longer required.
    const cancelTicket = (ticketId, employeeEid) => {
        const ticket = tickets.find((item) => item.id === ticketId);

        if (!ticket || ticket.employeeEid !== employeeEid) {
            return false;
        }

        const cancellableStatuses = [
            'Open',
            'In Progress',
            'Reopened'
        ];

        if (!cancellableStatuses.includes(ticket.status)) {
            return false;
        }

        const now = new Date().toISOString();

        const newActivity = createActivityEntry(
            'Ticket Cancelled',
            'Employee cancelled the request because assistance was no longer required.',
            now
        );

        setTickets((previousTickets) =>
            previousTickets.map((item) =>
                item.id === ticketId
                    ? {
                        ...item,
                        status: 'Cancelled',
                        cancelledAt: now,
                        cancelledBy: 'Employee',
                        activity: [
                            ...(item.activity || []),
                            newActivity
                        ]
                    }
                    : item
            )
        );

        setAssignmentHistory((previousHistory) =>
            previousHistory.map((record) =>
                record.ticketId === ticketId &&
                    record.assignmentStatus === 'Current'
                    ? {
                        ...record,
                        unassignedAt: now,
                        reassignedTo: null,
                        assignmentStatus: 'Cancelled'
                    }
                    : record
            )
        );

        return true;
    };


    // Employee confirms that the issue has been resolved.
    const confirmTicket = async (ticketId) => {
        try {
            const token = localStorage.getItem('authToken');

            if (!token) {
                console.error('No authentication token found.');
                return false;
            }

            await axios.patch(
                `${API_URL}/tickets/${ticketId}/confirm`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await refreshTickets();

            return true;

        } catch (error) {
            console.error(
                'Unable to confirm ticket:',
                error.response?.data?.message || error.message
            );

            return false;
        }
    };


    // Employee reopens a ticket if the issue is not resolved.
    const reopenTicket = async (ticketId, reason) => {
        try {
            if (!reason?.trim()) {
                return false;
            }

            const token = localStorage.getItem('authToken');

            if (!token) {
                console.error('No authentication token found.');
                return false;
            }

            await axios.patch(
                `${API_URL}/tickets/${ticketId}/reopen`,
                {
                    reason: reason.trim()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await refreshTickets();

            return true;

        } catch (error) {
            console.error(
                'Unable to reopen ticket:',
                error.response?.data?.message || error.message
            );

            return false;
        }
    };

    // Persist all shared dashboard data.
    useEffect(() => {
        const dataToSave = {
            users,
            engineers,
            tickets,
            assignmentHistory
        };

        localStorage.setItem(
            'adminDashboardData',
            JSON.stringify(dataToSave)
        );
    }, [users, engineers, tickets, assignmentHistory]);

    return (
        <AdminDataContext.Provider
            value={{
                users,
                setUsers,
                refreshTickets,
                updateUserLastLogin,
                engineers,
                setEngineers,
                tickets,
                setTickets,
                createTicket,
                assignmentHistory,
                setAssignmentHistory,
                assignTicket,
                unassignTicket,
                resolveTicket,
                addInternalRemark,
                editInternalRemark,
                deleteInternalRemark,
                confirmTicket,
                reopenTicket,
                cancelTicket
            }}
        >
            {children}
        </AdminDataContext.Provider>
    );
}

export function useAdminData() {
    return useContext(AdminDataContext);
}