
import { useState } from 'react';
import './UserManagement.css';
import { useTranslation } from 'react-i18next';

import {
    Users,
    UserRound,
    UserCog,
    ShieldCheck
} from 'lucide-react';

function UserManagement() {
    const { t } = useTranslation();

    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('All Roles');
    const [departmentFilter, setDepartmentFilter] = useState('All Departments');
    const [selectedUser, setSelectedUser] = useState(null);

    // Dummy records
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

    const getRoleLabel = (role) => {
        const roleKeys = {
            'Employee': 'admin.userManagement.employee',
            'Technical Engineer': 'admin.userManagement.technicalEngineer',
            'Admin': 'admin.userManagement.admin'
        };

        return t(roleKeys[role] || role, { defaultValue: role });
    };

    const getDepartmentLabel = (department) => {
        const departmentKeys = {
            'IT Department': 'admin.userManagement.itDepartment',
            'Finance Department': 'admin.userManagement.financeDepartment',
            'HR Department': 'admin.userManagement.hrDepartment'
        };

        return t(departmentKeys[department] || department, {
            defaultValue: department
        });
    };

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

    const handleAccessToggle = () => {
        const action = selectedUser.accessEnabled
            ? 'disable'
            : 'enable';

        const confirmed = window.confirm(
            t(`admin.userManagement.confirm${action === 'disable' ? 'Disable' : 'Enable'}`)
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
    };

    return (
        <div className="admin-user-management-page">

            <div className="user-management-heading">
                <h1>{t('admin.userManagement.title')}</h1>
                <p>{t('admin.userManagement.subtitle')}</p>
            </div>

            <div className="user-management-stats">

                <div className="user-stat-card">
                    <div className="user-stat-icon total-users">
                        <Users size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>{t('admin.userManagement.totalUsers')}</p>
                        <h2>25</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon employees">
                        <UserRound size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>{t('admin.userManagement.employees')}</p>
                        <h2>18</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon engineers">
                        <UserCog size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>{t('admin.userManagement.technicalEngineers')}</p>
                        <h2>5</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon admins">
                        <ShieldCheck size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>{t('admin.userManagement.administrators')}</p>
                        <h2>2</h2>
                    </div>
                </div>

            </div>

            <div className="user-management-filters">

                <input
                    type="text"
                    placeholder={t('admin.userManagement.searchPlaceholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                >
                    <option value="All Roles">
                        {t('admin.userManagement.allRoles')}
                    </option>
                    <option value="Employee">
                        {getRoleLabel('Employee')}
                    </option>
                    <option value="Technical Engineer">
                        {getRoleLabel('Technical Engineer')}
                    </option>
                    <option value="Admin">
                        {getRoleLabel('Admin')}
                    </option>
                </select>

                <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                >
                    <option value="All Departments">
                        {t('admin.userManagement.allDepartments')}
                    </option>
                    <option value="IT Department">
                        {getDepartmentLabel('IT Department')}
                    </option>
                    <option value="Finance Department">
                        {getDepartmentLabel('Finance Department')}
                    </option>
                    <option value="HR Department">
                        {getDepartmentLabel('HR Department')}
                    </option>
                </select>

            </div>

            <div className="user-management-table-card">

                <div className="user-table-header">
                    <h2>{t('admin.userManagement.allUsers')}</h2>

                    <span>
                        {t('admin.userManagement.showingUsers', {
                            count: filteredUsers.length
                        })}
                    </span>
                </div>

                <div className="user-table-container">

                    <table className="user-management-table">

                        <thead>
                            <tr>
                                <th>{t('admin.userManagement.userId')}</th>
                                <th>{t('admin.userManagement.name')}</th>
                                <th>{t('admin.userManagement.employeeId')}</th>
                                <th>{t('admin.userManagement.department')}</th>
                                <th>{t('admin.userManagement.role')}</th>
                                <th>{t('admin.userManagement.lastLogin')}</th>
                                <th>{t('common.actions')}</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredUsers.map((user) => (
                                <tr key={user.id}>

                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.eid}</td>
                                    <td>{getDepartmentLabel(user.department)}</td>
                                    <td>{getRoleLabel(user.role)}</td>
                                    <td>{user.lastLogin}</td>

                                    <td>
                                        <button
                                            className="view-user-btn"
                                            onClick={() => setSelectedUser(user)}
                                        >
                                            {t('common.view')}
                                        </button>
                                    </td>

                                </tr>
                            ))}

                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="no-users">
                                        {t('admin.userManagement.noUsersFound')}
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
                                <h2>{t('admin.userManagement.userDetails')}</h2>
                                <p>{t('admin.userManagement.userDetailsSubtitle')}</p>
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
                                <span>{t('admin.userManagement.fullName')}</span>
                                <strong>{selectedUser.name}</strong>
                            </div>

                            <div>
                                <span>{t('admin.userManagement.userId')}</span>
                                <strong>{selectedUser.id}</strong>
                            </div>

                            <div>
                                <span>{t('admin.userManagement.employeeId')}</span>
                                <strong>{selectedUser.eid}</strong>
                            </div>

                            <div>
                                <span>{t('admin.userManagement.emailAddress')}</span>
                                <strong>{selectedUser.email}</strong>
                            </div>

                            <div>
                                <span>{t('admin.userManagement.department')}</span>
                                <strong>{getDepartmentLabel(selectedUser.department)}</strong>
                            </div>

                            <div>
                                <span>{t('admin.userManagement.role')}</span>
                                <strong>{getRoleLabel(selectedUser.role)}</strong>
                            </div>

                            <div>
                                <span>{t('admin.userManagement.lastLogin')}</span>
                                <strong>{selectedUser.lastLogin}</strong>
                            </div>

                        </div>

                        <div className="account-access-section">

                            <h3>{t('admin.userManagement.accountAccessControl')}</h3>

                            <p>
                                {t('admin.userManagement.accountAccess')}:
                                <strong>
                                    {selectedUser.accessEnabled
                                        ? ` ${t('admin.userManagement.enabled')}`
                                        : ` ${t('admin.userManagement.disabled')}`}
                                </strong>
                            </p>

                            <button
                                className={
                                    selectedUser.accessEnabled
                                        ? 'disable-account-btn'
                                        : 'enable-account-btn'
                                }
                                onClick={handleAccessToggle}
                            >
                                {selectedUser.accessEnabled
                                    ? t('admin.userManagement.disableAccount')
                                    : t('admin.userManagement.enableAccount')}
                            </button>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

export default UserManagement;
