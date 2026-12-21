import { useState } from 'react';
import './UserManagement.css';
import { Users, 
        UserRound, 
        UserCog, 
        ShieldCheck 
       } from 'lucide-react';

function UserManagement() {

    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('All Roles');
    const [departmentFilter, setDepartmentFilter] = useState('All Departments');
    const [selectedUser, setSelectedUser] = useState(null);

    //dummy records//
    const [users, setUsers] = useState([
        {
            id: 'USR-001',
            name: 'Amit Verma',
            eid: '094672',
            email: 'amit.verma@ncl.co.in',
            department: 'IT Department',
            role: 'Technical Engineer',
            lastLogin: '20/12/2026',
            accessEnabled: true
            
        },
        {
            id: 'USR-002',
            name: 'Priya Singh',
            eid: '094673',
            email: 'priya.singh@ncl.co.in',
            department: 'IT Department',
            role: 'Technical Engineer',
            lastLogin: '12/05/2026',
            accessEnabled: true
            
        },
        {
            id: 'USR-003',
            name: 'Rahul Sharma',
            eid: '094674',
            email: 'rahul.sharma@ncl.co.in',
            department: 'Finance Department',
            role: 'Employee',
            lastLogin: '02/11/2026',
            accessEnabled: true
        },
        {
            id: 'USR-004',
            name: 'Neha Gupta',
            eid: '094675',
            email: 'neha.gupta@ncl.co.in',
            department: 'HR Department',
            role: 'Employee',
            lastLogin: '24/08/2026',
            accessEnabled: true
        },
        {
            id: 'USR-005',
            name: 'Admin',
            eid: 'ADMIN001',
            email: 'admin@ncl.co.in',
            department: 'IT Department',
            role: 'Admin',
            lastLogin: '05/11/2026',
            accessEnabled: true
        }
    ]);


    const filteredUsers = users.filter((user) => {

        const matchesSearch =
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.eid.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRole =
            roleFilter === 'All Roles' || user.role === roleFilter;

        const matchesDepartment =
            departmentFilter === 'All Departments' ||
            user.department === departmentFilter;

        return matchesSearch && matchesRole && matchesDepartment;
    });

    return (
        <div className="admin-user-management-page">

            <div className="user-management-heading">
                <h1>User Management</h1>
                <p>Manage and monitor registered employees.</p>
            </div>

            <div className="user-management-stats">
                <div className="user-stat-card">
                    <div className="user-stat-icon total-users">
                        <Users size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>Total Users</p>
                        <h2>25</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon employees">
                        <UserRound size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>Employees</p>
                        <h2>18</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon engineers">
                        <UserCog size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>Technical Engineers</p>
                        <h2>5</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon admins">
                        <ShieldCheck size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>Administrators</p>
                        <h2>2</h2>
                    </div>
                </div>
            </div>


            <div className="user-management-filters">

                <input
                    type="text"
                    placeholder="Search by Name, EID or Email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                >
                    <option value="All Roles">All Roles</option>
                    <option value="Employee">Employee</option>
                    <option value="Technical Engineer">Technical Engineer</option>
                    <option value="Admin">Admin</option>
                </select>

                <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                >
                    <option value="All Departments">All Departments</option>
                    <option value="IT Department">IT Department</option>
                    <option value="Finance Department">Finance Department</option>
                    <option value="HR Department">HR Department</option>
                </select>

            </div>


            <div className="user-management-table-card">

                <div className="user-table-header">
                    <h2>All Users</h2>

                    <span>
                        Showing {filteredUsers.length} users
                    </span>
                </div>

                <div className="user-table-container">

                    <table className="user-management-table">

                        <thead>
                            <tr>
                                <th>User ID</th>
                                <th>Name</th>
                                <th>Employee ID</th>
                                <th>Department</th>
                                <th>Role</th>
                                <th>Last Login</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredUsers.map((user) => (
                                <tr key={user.id}>

                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.eid}</td>
                                    <td>{user.department}</td>
                                    <td>{user.role}</td>
                                    <td>{user.lastLogin}</td>

                                    <td>
                                        <button
                                            className="view-user-btn"
                                            onClick={() => setSelectedUser(user)}
                                        >
                                            View
                                        </button>
                                    </td>

                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="no-users">
                                        No users found.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {selectedUser && (
                <div className="user-modal-overlay">
                    <div className="user-modal">

                        <div className="user-modal-header">
                            <div>
                                <h2>User Details</h2>
                                <p>View employee information and manage account access.</p>
                            </div>

                            <button
                                className="close-modal-btn"
                                onClick={() => setSelectedUser(null)}
                            >
                                ×
                            </button>
                        </div>

                        <div className="user-modal-details">
                            <div>
                                <span>Full Name</span>
                                <strong>{selectedUser.name}</strong>
                            </div>

                            <div>
                                <span>User ID</span>
                                <strong>{selectedUser.id}</strong>
                            </div>

                            <div>
                                <span>Employee ID</span>
                                <strong>{selectedUser.eid}</strong>
                            </div>

                            <div>
                                <span>Email Address</span>
                                <strong>{selectedUser.email}</strong>
                            </div>

                            <div>
                                <span>Department</span>
                                <strong>{selectedUser.department}</strong>
                            </div>

                            <div>
                                <span>Role</span>
                                <strong>{selectedUser.role}</strong>
                            </div>

                            <div>
                                <span>Last Login</span>
                                <strong>{selectedUser.lastLogin}</strong>
                            </div>
                        </div>

                        <div className="account-access-section">
                            <h3>Account Access Control</h3>

                            <p>
                                Account access:
                                <strong>
                                    {selectedUser.accessEnabled ? ' Enabled' : ' Disabled'}
                                </strong>
                            </p>

                            <button
                                className={
                                    selectedUser.accessEnabled
                                        ? 'disable-account-btn'
                                        : 'enable-account-btn'
                                }
                                onClick={() => {
                                    const action = selectedUser.accessEnabled
                                        ? 'disable'
                                        : 'enable';

                                    const confirmed = window.confirm(
                                        `Are you sure you want to ${action} this account?`
                                    );

                                    if (!confirmed) return;

                                    const updatedUser = {
                                        ...selectedUser,
                                        accessEnabled: !selectedUser.accessEnabled
                                    };

                                    setUsers((prevUsers) =>
                                        prevUsers.map((user) =>
                                            user.id === selectedUser.id ? updatedUser : user
                                        )
                                    );

                                    setSelectedUser(updatedUser);
                                }}
                            >
                                {selectedUser.accessEnabled ? 'Disable Account' : 'Enable Account'}
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
        
        
    );
}

export default UserManagement;