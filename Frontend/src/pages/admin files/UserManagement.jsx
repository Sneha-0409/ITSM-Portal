
import { useState } from 'react';
import './UserManagement.css';
import { useTranslation } from 'react-i18next';
import { useAdminData } from '../../context/AdminDataContext.jsx';
import axios from 'axios';

import {
    Users,
    UserRound,
    UserCog,
    ShieldCheck
} from 'lucide-react';

function UserManagement() {
    const { t } = useTranslation();
    const { users, setUsers } = useAdminData();

    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('All Roles');
    const [departmentFilter, setDepartmentFilter] = useState('All Departments');
    const [selectedUser, setSelectedUser] = useState(null);

    const getRoleLabel = (role) => {
        const roleKeys = {
            Employee: 'admin.userManagement.employee',
            'Technical Engineer': 'admin.userManagement.technicalEngineers',
            Admin: 'admin.userManagement.admin'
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

    const totalUsers = users.length;

    const employeeCount = users.filter(
        (user) => user.role === 'Employee'
    ).length;

    const engineerCount = users.filter(
        (user) => user.role === 'Technical Engineer'
    ).length;

    const adminCount = users.filter(
        (user) => user.role === 'Admin'
    ).length;

    const handleAccessToggle = async () => {
        const action = selectedUser.accessEnabled
            ? 'disable'
            : 'enable';

        const confirmed = window.confirm(
            t(`admin.userManagement.confirm${action === 'disable' ? 'Disable' : 'Enable'}`)
        );

        if (!confirmed) return;

        try {
            const token = localStorage.getItem('authToken');

            const response = await axios.patch(
                `http://localhost:3000/api/users/${selectedUser.databaseId}/access`,
                {
                    isActive: !selectedUser.accessEnabled
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const updatedUser = {
                ...selectedUser,
                accessEnabled: response.data.user.isActive
            };

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user.id === selectedUser.id ? updatedUser : user
                )
            );

            setSelectedUser(updatedUser);

        } catch (error) {
            console.error(
                'Unable to update account access:',
                error.response?.data?.message || error.message
            );

            window.alert('Unable to update account access.');
        }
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
                        <h2>{totalUsers}</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon employees">
                        <UserRound size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>{t('admin.userManagement.employees')}</p>
                        <h2>{employeeCount}</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon engineers">
                        <UserCog size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>{t('admin.userManagement.technicalEngineers')}</p>
                        <h2>{engineerCount}</h2>
                    </div>
                </div>

                <div className="user-stat-card">
                    <div className="user-stat-icon admins">
                        <ShieldCheck size={27} />
                    </div>

                    <div className="user-stat-info">
                        <p>{t('admin.userManagement.administrators')}</p>
                        <h2>{adminCount}</h2>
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

                    {[...new Set(users.map((user) => user.department))]
                        .map((department) => (
                            <option key={department} value={department}>
                                {getDepartmentLabel(department)}
                            </option>
                        ))}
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
                                <tr
                                    key={user.id}
                                    className={!user.accessEnabled ? 'user-disabled-row' : ''}
                                >

                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.eid}</td>
                                    <td>{getDepartmentLabel(user.department)}</td>
                                    <td>{getRoleLabel(user.role)}</td>
                                    <td>
                                        {user.lastLogin
                                            ? new Date(user.lastLogin).toLocaleDateString('en-GB')
                                            : 'Never'}
                                    </td>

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
                                <h2>{t('admin.userManagement.accountAccessTitle')}</h2>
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
                                <span>{t('admin.userManagement.emailAddress')}</span>
                                <strong>{selectedUser.email}</strong>
                            </div>
                        </div>

                        <div className="account-access-section">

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
