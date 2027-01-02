
// import { useState, useEffect } from 'react';
// import api from '../../services/api';
// import './UserManagement.css';
// import { useTranslation } from 'react-i18next';
// import { useAdminData } from '../../context/AdminDataContext.jsx';
// import axios from 'axios';

// import {
//     Users,
//     UserRound,
//     UserCog,
//     ShieldCheck
// } from 'lucide-react';

// function UserManagement() {
//     const { t } = useTranslation();
//     const { users, setUsers } = useAdminData();

//     const [searchTerm, setSearchTerm] = useState('');
//     const [roleFilter, setRoleFilter] = useState('All Roles');
//     const [departmentFilter, setDepartmentFilter] = useState('All Departments');
//     const [selectedUser, setSelectedUser] = useState(null);
//     const [assignedAssets, setAssignedAssets] = useState([]);
//     const [assetsLoading, setAssetsLoading] = useState(false);
//     const [assetsError, setAssetsError] = useState('');

//     const [showAddAssetForm, setShowAddAssetForm] = useState(false);

//     const [newAsset, setNewAsset] = useState({
//         assetTag: '',
//         name: '',
//         serialNumber: '',
//         assignedDate: '',
//         status: 'ACTIVE'
//     });

//     const [addingAsset, setAddingAsset] = useState(false);
//     const [addAssetError, setAddAssetError] = useState('');

//     // Edit Asset states
//     const [editingAsset, setEditingAsset] = useState(null);

//     const [editAssetData, setEditAssetData] = useState({
//         assetTag: '',
//         name: '',
//         serialNumber: '',
//         assignedDate: '',
//         status: 'ACTIVE'
//     });

//     const [updatingAsset, setUpdatingAsset] = useState(false);
//     const [editAssetError, setEditAssetError] = useState('');

//     // Delete Asset state
//     const [deletingAssetId, setDeletingAssetId] = useState(null);

//     useEffect(() => {
//         const fetchAssignedAssets = async () => {
//             if (!selectedUser || selectedUser.role !== 'Employee') {
//                 setAssignedAssets([]);
//                 return;
//             }

//             try {
//                 setAssetsLoading(true);
//                 setAssetsError('');

//                 const response = await api.get(
//                     `/users/${selectedUser.databaseId}/assets`
//                 );

//                 setAssignedAssets(response.data.assets || []);

//             } catch (error) {
//                 console.error(
//                     'Error fetching assigned assets:',
//                     error.response?.data?.message || error.message
//                 );

//                 setAssetsError(
//                     error.response?.data?.message ||
//                     'Unable to fetch assigned assets.'
//                 );

//             } finally {
//                 setAssetsLoading(false);
//             }
//         };

//         fetchAssignedAssets();
//     }, [selectedUser]);

//     const getRoleLabel = (role) => {
//         const roleKeys = {
//             Employee: 'admin.userManagement.employee',
//             'Technical Engineer': 'admin.userManagement.technicalEngineers',
//             Admin: 'admin.userManagement.admin'
//         };

//         return t(roleKeys[role] || role, { defaultValue: role });
//     };

//     const getDepartmentLabel = (department) => {
//         const departmentKeys = {
//             'IT Department': 'admin.userManagement.itDepartment',
//             'Finance Department': 'admin.userManagement.financeDepartment',
//             'HR Department': 'admin.userManagement.hrDepartment'
//         };

//         return t(departmentKeys[department] || department, {
//             defaultValue: department
//         });
//     };

//     const filteredUsers = users.filter((user) => {
//         const matchesSearch =
//             user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             user.eid.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             user.email.toLowerCase().includes(searchTerm.toLowerCase());

//         const matchesRole =
//             roleFilter === 'All Roles' || user.role === roleFilter;

//         const matchesDepartment =
//             departmentFilter === 'All Departments' ||
//             user.department === departmentFilter;

//         return matchesSearch && matchesRole && matchesDepartment;
//     });

//     const totalUsers = users.length;

//     const employeeCount = users.filter(
//         (user) => user.role === 'Employee'
//     ).length;

//     const engineerCount = users.filter(
//         (user) => user.role === 'Technical Engineer'
//     ).length;

//     const adminCount = users.filter(
//         (user) => user.role === 'Admin'
//     ).length;

//     const handleAccessToggle = async () => {
//         const action = selectedUser.accessEnabled
//             ? 'disable'
//             : 'enable';

//         const confirmed = window.confirm(
//             t(`admin.userManagement.confirm${action === 'disable' ? 'Disable' : 'Enable'}`)
//         );

//         if (!confirmed) return;

//         try {
//             const token = localStorage.getItem('authToken');

//             const response = await axios.patch(
//                 `http://localhost:3000/api/users/${selectedUser.databaseId}/access`,
//                 {
//                     isActive: !selectedUser.accessEnabled
//                 },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     }
//                 }
//             );

//             const updatedUser = {
//                 ...selectedUser,
//                 accessEnabled: response.data.user.isActive
//             };

//             setUsers((previousUsers) =>
//                 previousUsers.map((user) =>
//                     user.id === selectedUser.id ? updatedUser : user
//                 )
//             );

//             setSelectedUser(updatedUser);

//         } catch (error) {
//             console.error(
//                 'Unable to update account access:',
//                 error.response?.data?.message || error.message
//             );

//             window.alert('Unable to update account access.');
//         }
//     };

//     const handleAddAsset = async (e) => {
//         e.preventDefault();

//         if (!selectedUser?.databaseId) {
//             setAddAssetError("Employee information is missing.");
//             return;
//         }

//         try {
//             setAddingAsset(true);
//             setAddAssetError('');

//             const response = await api.post('/assets', {
//                 ...newAsset,
//                 assignedToId: selectedUser.databaseId
//             });

//             if (response.data.success) {
//                 // Refresh the employee's assigned assets
//                 const assetsResponse = await api.get(
//                     `/users/${selectedUser.databaseId}/assets`
//                 );

//                 setAssignedAssets(assetsResponse.data.assets || []);

//                 // Reset the form
//                 setNewAsset({
//                     assetTag: '',
//                     name: '',
//                     serialNumber: '',
//                     assignedDate: '',
//                     status: 'ACTIVE'
//                 });

//                 setShowAddAssetForm(false);
//             }
//         } catch (error) {
//             setAddAssetError(
//                 error.response?.data?.message ||
//                 "Unable to create and assign asset."
//             );
//         } finally {
//             setAddingAsset(false);
//         }
//     };

//     const handleEditAsset = async (e) => {
//         e.preventDefault();

//         if (!editingAsset) return;

//         try {
//             setUpdatingAsset(true);
//             setEditAssetError('');

//             await api.patch(`/assets/${editingAsset.id}`, editAssetData);

//             // Refresh assigned assets
//             const response = await api.get(
//                 `/users/${selectedUser.databaseId}/assets`
//             );

//             setAssignedAssets(response.data.assets || []);
//             setEditingAsset(null);

//         } catch (error) {
//             setEditAssetError(
//                 error.response?.data?.message || "Unable to update asset."
//             );
//         } finally {
//             setUpdatingAsset(false);
//         }
//     };

//     const handleDeleteAsset = async (asset) => {
//         const confirmed = window.confirm(
//             `Are you sure you want to delete ${asset.name} (${asset.assetTag})?`
//         );

//         if (!confirmed) return;

//         try {
//             setDeletingAssetId(asset.id);

//             await api.delete(`/assets/${asset.id}`);

//             setAssignedAssets((previousAssets) =>
//                 previousAssets.filter((item) => item.id !== asset.id)
//             );

//         } catch (error) {
//             window.alert(
//                 error.response?.data?.message || "Unable to delete asset."
//             );
//         } finally {
//             setDeletingAssetId(null);
//         }
//     };

//     return (
//         <div className="admin-user-management-page">

//             <div className="user-management-heading">
//                 <h1>{t('admin.userManagement.title')}</h1>
//                 <p>{t('admin.userManagement.subtitle')}</p>
//             </div>

//             <div className="user-management-stats">

//                 <div className="user-stat-card">
//                     <div className="user-stat-icon total-users">
//                         <Users size={27} />
//                     </div>

//                     <div className="user-stat-info">
//                         <p>{t('admin.userManagement.totalUsers')}</p>
//                         <h2>{totalUsers}</h2>
//                     </div>
//                 </div>

//                 <div className="user-stat-card">
//                     <div className="user-stat-icon employees">
//                         <UserRound size={27} />
//                     </div>

//                     <div className="user-stat-info">
//                         <p>{t('admin.userManagement.employees')}</p>
//                         <h2>{employeeCount}</h2>
//                     </div>
//                 </div>

//                 <div className="user-stat-card">
//                     <div className="user-stat-icon engineers">
//                         <UserCog size={27} />
//                     </div>

//                     <div className="user-stat-info">
//                         <p>{t('admin.userManagement.technicalEngineers')}</p>
//                         <h2>{engineerCount}</h2>
//                     </div>
//                 </div>

//                 <div className="user-stat-card">
//                     <div className="user-stat-icon admins">
//                         <ShieldCheck size={27} />
//                     </div>

//                     <div className="user-stat-info">
//                         <p>{t('admin.userManagement.administrators')}</p>
//                         <h2>{adminCount}</h2>
//                     </div>
//                 </div>

//             </div>

//             <div className="user-management-filters">

//                 <input
//                     type="text"
//                     placeholder={t('admin.userManagement.searchPlaceholder')}
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                 />

//                 <select
//                     value={roleFilter}
//                     onChange={(e) => setRoleFilter(e.target.value)}
//                 >
//                     <option value="All Roles">
//                         {t('admin.userManagement.allRoles')}
//                     </option>
//                     <option value="Employee">
//                         {getRoleLabel('Employee')}
//                     </option>
//                     <option value="Technical Engineer">
//                         {getRoleLabel('Technical Engineer')}
//                     </option>
//                     <option value="Admin">
//                         {getRoleLabel('Admin')}
//                     </option>
//                 </select>

//                 <select
//                     value={departmentFilter}
//                     onChange={(e) => setDepartmentFilter(e.target.value)}
//                 >
//                     <option value="All Departments">
//                         {t('admin.userManagement.allDepartments')}
//                     </option>

//                     {[...new Set(users.map((user) => user.department))]
//                         .map((department) => (
//                             <option key={department} value={department}>
//                                 {getDepartmentLabel(department)}
//                             </option>
//                         ))}
//                 </select>

//             </div>

//             <div className="user-management-table-card">

//                 <div className="user-table-header">
//                     <h2>{t('admin.userManagement.allUsers')}</h2>

//                     <span>
//                         {t('admin.userManagement.showingUsers', {
//                             count: filteredUsers.length
//                         })}
//                     </span>
//                 </div>

//                 <div className="user-table-container">

//                     <table className="user-management-table">

//                         <thead>
//                             <tr>
//                                 <th>{t('admin.userManagement.userId')}</th>
//                                 <th>{t('admin.userManagement.name')}</th>
//                                 <th>{t('admin.userManagement.employeeId')}</th>
//                                 <th>{t('admin.userManagement.department')}</th>
//                                 <th>{t('admin.userManagement.role')}</th>
//                                 <th>{t('admin.userManagement.lastLogin')}</th>
//                                 <th>{t('common.actions')}</th>
//                             </tr>
//                         </thead>

//                         <tbody>

//                             {filteredUsers.map((user) => (
//                                 <tr
//                                     key={user.id}
//                                     className={!user.accessEnabled ? 'user-disabled-row' : ''}
//                                 >

//                                     <td>{user.id}</td>
//                                     <td>{user.name}</td>
//                                     <td>{user.eid}</td>
//                                     <td>{getDepartmentLabel(user.department)}</td>
//                                     <td>{getRoleLabel(user.role)}</td>
//                                     <td>
//                                         {user.lastLogin
//                                             ? new Date(user.lastLogin).toLocaleDateString('en-GB')
//                                             : 'Never'}
//                                     </td>

//                                     <td>
//                                         <button
//                                             className="view-user-btn"
//                                             onClick={() => setSelectedUser(user)}
//                                         >
//                                             {t('common.view')}
//                                         </button>
//                                     </td>

//                                 </tr>
//                             ))}

//                             {filteredUsers.length === 0 && (
//                                 <tr>
//                                     <td colSpan="7" className="no-users">
//                                         {t('admin.userManagement.noUsersFound')}
//                                     </td>
//                                 </tr>
//                             )}

//                         </tbody>

//                     </table>

//                 </div>

//             </div>

//             {selectedUser && (
//                 <div className="user-modal-overlay">
//                     <div className="user-modal">

//                         <div className="user-modal-header">
//                             <div>
//                                 <h2>{t('admin.userManagement.accountAccessTitle')}</h2>
//                             </div>

//                             <button
//                                 className="close-modal-btn"
//                                 onClick={() => setSelectedUser(null)}
//                             >
//                                 ×
//                             </button>
//                         </div>

//                         <div className="user-modal-details">
//                             <div>
//                                 <span>{t('admin.userManagement.emailAddress')}</span>
//                                 <strong>{selectedUser.email}</strong>
//                             </div>
//                         </div>


//                         <div className="assigned-assets-section">
//                             <div className="assigned-assets-header">
//                                 <h3>Assigned Assets</h3>
//                                 <span className="asset-count">
//                                     {assignedAssets.length} Assets
//                                 </span>
//                                 <button
//                                     className="add-asset-btn"
//                                     onClick={() => {
//                                         setShowAddAssetForm(!showAddAssetForm);
//                                         setAddAssetError('');
//                                     }}
//                                 >
//                                     + Assign New Asset
//                                 </button>
//                             </div>

//                             {showAddAssetForm && (
//                                 <form className="add-asset-form" onSubmit={handleAddAsset}>
//                                     <h4>Assign New Asset</h4>

//                                     <div className="asset-form-grid">
//                                         <input
//                                             type="text"
//                                             placeholder="Asset Tag (e.g. AST-1006)"
//                                             value={newAsset.assetTag}
//                                             onChange={(e) =>
//                                                 setNewAsset({ ...newAsset, assetTag: e.target.value })
//                                             }
//                                             required
//                                         />

//                                         <input
//                                             type="text"
//                                             placeholder="Asset Name"
//                                             value={newAsset.name}
//                                             onChange={(e) =>
//                                                 setNewAsset({ ...newAsset, name: e.target.value })
//                                             }
//                                             required
//                                         />

//                                         <input
//                                             type="text"
//                                             placeholder="Serial Number"
//                                             value={newAsset.serialNumber}
//                                             onChange={(e) =>
//                                                 setNewAsset({ ...newAsset, serialNumber: e.target.value })
//                                             }
//                                             required
//                                         />

//                                         <input
//                                             type="date"
//                                             value={newAsset.assignedDate}
//                                             onChange={(e) =>
//                                                 setNewAsset({ ...newAsset, assignedDate: e.target.value })
//                                             }
//                                             required
//                                         />

//                                         <select
//                                             value={newAsset.status}
//                                             onChange={(e) =>
//                                                 setNewAsset({ ...newAsset, status: e.target.value })
//                                             }
//                                         >
//                                             <option value="ACTIVE">Active</option>
//                                             <option value="UNDER_MAINTENANCE">Under Maintenance</option>
//                                         </select>
//                                     </div>

//                                     {addAssetError && (
//                                         <p className="assets-error">{addAssetError}</p>
//                                     )}

//                                     <button type="submit" disabled={addingAsset}>
//                                         {addingAsset ? "Assigning..." : "Save & Assign Asset"}
//                                     </button>
//                                 </form>
//                             )}



//                             {assetsLoading ? (
//                                 <p className="assets-message">Loading assets...</p>
//                             ) : assetsError ? (
//                                 <p className="assets-error">{assetsError}</p>
//                             ) : assignedAssets.length === 0 ? (
//                                 <p className="assets-message">
//                                     No assets assigned to this employee.
//                                 </p>
//                             ) : (
//                                 <div className="assigned-assets-list">
//                                     {assignedAssets.map((asset) => (
//                                         <div className="assigned-asset-card" key={asset.id}>
//                                             <div className="assigned-asset-info">
//                                                 <h4>{asset.name}</h4>
//                                                 <p>
//                                                     Asset Tag: <strong>{asset.assetTag}</strong>
//                                                 </p>
//                                                 <p>
//                                                     Serial Number: {asset.serialNumber}
//                                                 </p>
//                                                 <p>
//                                                     Assigned Date:{" "}
//                                                     {new Date(asset.assignedDate).toLocaleDateString('en-GB')}
//                                                 </p>
//                                             </div>

//                                             <span
//                                                 className={`asset-status ${asset.status === 'ACTIVE'
//                                                     ? 'asset-status-active'
//                                                     : 'asset-status-maintenance'
//                                                     }`}
//                                             >
//                                                 {asset.status === 'ACTIVE'
//                                                     ? 'Active'
//                                                     : 'Under Maintenance'}
//                                             </span>
//                                             <div className="asset-actions">
//                                                 <button
//                                                     type="button"
//                                                     className="edit-asset-btn"
//                                                     onClick={() => {
//                                                         console.log("Edit clicked:", asset);

//                                                         setEditingAsset(asset);

//                                                         setEditAssetData({
//                                                             assetTag: asset.assetTag,
//                                                             name: asset.name,
//                                                             serialNumber: asset.serialNumber,
//                                                             assignedDate: asset.assignedDate.split('T')[0],
//                                                             status: asset.status
//                                                         });

//                                                         setEditAssetError('');
//                                                     }}
//                                                 >
//                                                     Edit
//                                                 </button>

//                                                 <button
//                                                     type="button"
//                                                     className="delete-asset-btn"
//                                                     disabled={deletingAssetId === asset.id}
//                                                     onClick={() => handleDeleteAsset(asset)}
//                                                 >
//                                                     {deletingAssetId === asset.id ? 'Deleting...' : 'Delete'}
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}

//                         </div>

//                         <div className="account-access-section">

//                             <p>
//                                 {t('admin.userManagement.accountAccess')}:
//                                 <strong>
//                                     {selectedUser.accessEnabled
//                                         ? ` ${t('admin.userManagement.enabled')}`
//                                         : ` ${t('admin.userManagement.disabled')}`}
//                                 </strong>
//                             </p>

//                             <button
//                                 className={
//                                     selectedUser.accessEnabled
//                                         ? 'disable-account-btn'
//                                         : 'enable-account-btn'
//                                 }
//                                 onClick={handleAccessToggle}
//                             >
//                                 {selectedUser.accessEnabled
//                                     ? t('admin.userManagement.disableAccount')
//                                     : t('admin.userManagement.enableAccount')}
//                             </button>

//                         </div>

//                     </div>
//                 </div>
//             )}

//         </div>
//     );
// }

// export default UserManagement;



import { useState, useEffect, Fragment } from 'react';
import api from '../../services/api';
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

    // Assigned Assets
    const [assignedAssets, setAssignedAssets] = useState([]);
    const [assetsLoading, setAssetsLoading] = useState(false);
    const [assetsError, setAssetsError] = useState('');

    // Add Asset
    const [showAddAssetForm, setShowAddAssetForm] = useState(false);
    const [newAsset, setNewAsset] = useState({
        assetTag: '',
        name: '',
        serialNumber: '',
        assignedDate: '',
        status: 'ACTIVE'
    });
    const [addingAsset, setAddingAsset] = useState(false);
    const [addAssetError, setAddAssetError] = useState('');

    // Edit Asset
    const [editingAsset, setEditingAsset] = useState(null);
    const [editAssetData, setEditAssetData] = useState({
        assetTag: '',
        name: '',
        serialNumber: '',
        assignedDate: '',
        status: 'ACTIVE'
    });
    const [updatingAsset, setUpdatingAsset] = useState(false);
    const [editAssetError, setEditAssetError] = useState('');

    // Delete Asset
    const [deletingAssetId, setDeletingAssetId] = useState(null);

    // Fetch selected employee's assets
    useEffect(() => {
        const fetchAssignedAssets = async () => {
            if (!selectedUser || selectedUser.role !== 'Employee') {
                setAssignedAssets([]);
                return;
            }

            try {
                setAssetsLoading(true);
                setAssetsError('');

                const response = await api.get(
                    `/users/${selectedUser.databaseId}/assets`
                );

                setAssignedAssets(response.data.assets || []);
            } catch (error) {
                console.error(
                    'Error fetching assigned assets:',
                    error.response?.data?.message || error.message
                );

                setAssetsError(
                    error.response?.data?.message ||
                    'Unable to fetch assigned assets.'
                );
            } finally {
                setAssetsLoading(false);
            }
        };

        fetchAssignedAssets();
    }, [selectedUser]);

    // Role translation
    const getRoleLabel = (role) => {
        const roleKeys = {
            Employee: 'admin.userManagement.employee',
            'Technical Engineer': 'admin.userManagement.technicalEngineers',
            Admin: 'admin.userManagement.admin'
        };

        return t(roleKeys[role] || role, { defaultValue: role });
    };

    // Department translation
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

    // Filter users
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

    // Dashboard counts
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

    // Enable / Disable account
    const handleAccessToggle = async () => {
        const action = selectedUser.accessEnabled ? 'disable' : 'enable';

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

    // Add and assign asset
    const handleAddAsset = async (e) => {
        e.preventDefault();

        if (!selectedUser?.databaseId) {
            setAddAssetError('Employee information is missing.');
            return;
        }

        try {
            setAddingAsset(true);
            setAddAssetError('');

            const response = await api.post('/assets', {
                ...newAsset,
                assignedToId: selectedUser.databaseId
            });

            if (response.data.success) {
                const assetsResponse = await api.get(
                    `/users/${selectedUser.databaseId}/assets`
                );

                setAssignedAssets(assetsResponse.data.assets || []);

                setNewAsset({
                    assetTag: '',
                    name: '',
                    serialNumber: '',
                    assignedDate: '',
                    status: 'ACTIVE'
                });

                setShowAddAssetForm(false);
            }
        } catch (error) {
            setAddAssetError(
                error.response?.data?.message ||
                'Unable to create and assign asset.'
            );
        } finally {
            setAddingAsset(false);
        }
    };

    // Update asset
    const handleEditAsset = async (e) => {
        e.preventDefault();

        if (!editingAsset) return;

        try {
            setUpdatingAsset(true);
            setEditAssetError('');

            await api.patch(
                `/assets/${editingAsset.id}`,
                editAssetData
            );

            const response = await api.get(
                `/users/${selectedUser.databaseId}/assets`
            );

            setAssignedAssets(response.data.assets || []);
            setEditingAsset(null);
        } catch (error) {
            setEditAssetError(
                error.response?.data?.message ||
                'Unable to update asset.'
            );
        } finally {
            setUpdatingAsset(false);
        }
    };

    // Delete asset
    const handleDeleteAsset = async (asset) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${asset.name} (${asset.assetTag})?`
        );

        if (!confirmed) return;

        try {
            setDeletingAssetId(asset.id);

            await api.delete(`/assets/${asset.id}`);

            setAssignedAssets((previousAssets) =>
                previousAssets.filter((item) => item.id !== asset.id)
            );

            if (editingAsset?.id === asset.id) {
                setEditingAsset(null);
            }
        } catch (error) {
            window.alert(
                error.response?.data?.message ||
                'Unable to delete asset.'
            );
        } finally {
            setDeletingAssetId(null);
        }
    };

    return (
        <div className="admin-user-management-page">

            {/* Page Heading */}
            <div className="user-management-heading">
                <h1>{t('admin.userManagement.title')}</h1>
                <p>{t('admin.userManagement.subtitle')}</p>
            </div>

            {/* Dashboard Statistics */}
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

            {/* Search and Filters */}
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

            {/* Users Table */}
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

            {/* User Details Modal */}
            {selectedUser && (
                <div className="user-modal-overlay">

                    <div className="user-modal">

                        <div className="user-modal-header">
                            <div>
                                <h2>{t('admin.userManagement.accountAccessTitle')}</h2>
                            </div>

                            <button
                                className="close-modal-btn"
                                onClick={() => {
                                    setSelectedUser(null);
                                    setEditingAsset(null);
                                    setShowAddAssetForm(false);
                                }}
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

                        {/* Assigned Assets Section */}
                        {selectedUser.role === 'Employee' && (
                            <div className="assigned-assets-section">

                                <div className="assigned-assets-header">
                                    <h3>Assigned Assets</h3>

                                    <span className="asset-count">
                                        {assignedAssets.length} Assets
                                    </span>

                                    <button
                                        type="button"
                                        className="add-asset-btn"
                                        onClick={() => {
                                            setShowAddAssetForm(!showAddAssetForm);
                                            setAddAssetError('');
                                        }}
                                    >
                                        + Assign New Asset
                                    </button>
                                </div>

                                {/* Add Asset Form */}
                                {showAddAssetForm && (
                                    <form
                                        className="add-asset-form"
                                        onSubmit={handleAddAsset}
                                    >
                                        <h4>Assign New Asset</h4>

                                        <div className="asset-form-grid">

                                            <input
                                                type="text"
                                                placeholder="Asset Tag (e.g. AST-1006)"
                                                value={newAsset.assetTag}
                                                onChange={(e) =>
                                                    setNewAsset({
                                                        ...newAsset,
                                                        assetTag: e.target.value
                                                    })
                                                }
                                                required
                                            />

                                            <input
                                                type="text"
                                                placeholder="Asset Name"
                                                value={newAsset.name}
                                                onChange={(e) =>
                                                    setNewAsset({
                                                        ...newAsset,
                                                        name: e.target.value
                                                    })
                                                }
                                                required
                                            />

                                            <input
                                                type="text"
                                                placeholder="Serial Number"
                                                value={newAsset.serialNumber}
                                                onChange={(e) =>
                                                    setNewAsset({
                                                        ...newAsset,
                                                        serialNumber: e.target.value
                                                    })
                                                }
                                                required
                                            />

                                            <input
                                                type="date"
                                                value={newAsset.assignedDate}
                                                onChange={(e) =>
                                                    setNewAsset({
                                                        ...newAsset,
                                                        assignedDate: e.target.value
                                                    })
                                                }
                                                required
                                            />

                                            <select
                                                value={newAsset.status}
                                                onChange={(e) =>
                                                    setNewAsset({
                                                        ...newAsset,
                                                        status: e.target.value
                                                    })
                                                }
                                            >
                                                <option value="ACTIVE">Active</option>
                                                <option value="UNDER_MAINTENANCE">
                                                    Under Maintenance
                                                </option>
                                            </select>

                                        </div>

                                        {addAssetError && (
                                            <p className="assets-error">
                                                {addAssetError}
                                            </p>
                                        )}

                                        <div className="add-asset-actions">

                                            <button type="submit" disabled={addingAsset}>
                                                {addingAsset
                                                    ? 'Assigning...'
                                                    : 'Save & Assign Asset'}
                                            </button>

                                            <button
                                                type="button"
                                                className="cancel-asset-btn"
                                                onClick={() => {
                                                    setShowAddAssetForm(false);
                                                    setAddAssetError('');
                                                    setNewAsset({
                                                        assetTag: '',
                                                        name: '',
                                                        serialNumber: '',
                                                        assignedDate: '',
                                                        status: 'ACTIVE'
                                                    });
                                                }}
                                            >
                                                Cancel
                                            </button>

                                        </div>
                                    </form>
                                )}

                                {/* Assets List */}
                                {assetsLoading ? (
                                    <p className="assets-message">
                                        Loading assets...
                                    </p>
                                ) : assetsError ? (
                                    <p className="assets-error">
                                        {assetsError}
                                    </p>
                                ) : assignedAssets.length === 0 ? (
                                    <p className="assets-message">
                                        No assets assigned to this employee.
                                    </p>
                                ) : (
                                    <div className="assigned-assets-list">

                                        {assignedAssets.map((asset) => (
                                            <Fragment key={asset.id}>

                                                {/* Asset Card */}
                                                <div className="assigned-asset-card">

                                                    <div className="assigned-asset-info">
                                                        <h4>{asset.name}</h4>

                                                        <p>
                                                            Asset Tag:{' '}
                                                            <strong>{asset.assetTag}</strong>
                                                        </p>

                                                        <p>
                                                            Serial Number: {asset.serialNumber}
                                                        </p>

                                                        <p>
                                                            Assigned Date:{' '}
                                                            {new Date(asset.assignedDate)
                                                                .toLocaleDateString('en-GB')}
                                                        </p>
                                                    </div>

                                                    <span
                                                        className={`asset-status ${asset.status === 'ACTIVE'
                                                            ? 'asset-status-active'
                                                            : 'asset-status-maintenance'
                                                            }`}
                                                    >
                                                        {asset.status === 'ACTIVE'
                                                            ? 'Active'
                                                            : 'Under Maintenance'}
                                                    </span>

                                                    <div className="asset-actions">

                                                        <button
                                                            type="button"
                                                            className="edit-asset-btn"
                                                            onClick={() => {
                                                                setEditingAsset(asset);

                                                                setEditAssetData({
                                                                    assetTag: asset.assetTag,
                                                                    name: asset.name,
                                                                    serialNumber: asset.serialNumber,
                                                                    assignedDate: asset.assignedDate.split('T')[0],
                                                                    status: asset.status
                                                                });

                                                                setEditAssetError('');
                                                            }}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="delete-asset-btn"
                                                            disabled={deletingAssetId === asset.id}
                                                            onClick={() => handleDeleteAsset(asset)}
                                                        >
                                                            {deletingAssetId === asset.id
                                                                ? 'Deleting...'
                                                                : 'Delete'}
                                                        </button>

                                                    </div>

                                                </div>

                                                {/* Edit Form - appears directly below selected asset */}
                                                {editingAsset?.id === asset.id && (
                                                    <form
                                                        className="edit-asset-form"
                                                        onSubmit={handleEditAsset}
                                                    >
                                                        <h4>
                                                            Edit Asset: {editingAsset.assetTag}
                                                        </h4>

                                                        <div className="asset-form-grid">

                                                            <input
                                                                type="text"
                                                                placeholder="Asset Tag"
                                                                value={editAssetData.assetTag}
                                                                onChange={(e) =>
                                                                    setEditAssetData({
                                                                        ...editAssetData,
                                                                        assetTag: e.target.value
                                                                    })
                                                                }
                                                                required
                                                            />

                                                            <input
                                                                type="text"
                                                                placeholder="Asset Name"
                                                                value={editAssetData.name}
                                                                onChange={(e) =>
                                                                    setEditAssetData({
                                                                        ...editAssetData,
                                                                        name: e.target.value
                                                                    })
                                                                }
                                                                required
                                                            />

                                                            <input
                                                                type="text"
                                                                placeholder="Serial Number"
                                                                value={editAssetData.serialNumber}
                                                                onChange={(e) =>
                                                                    setEditAssetData({
                                                                        ...editAssetData,
                                                                        serialNumber: e.target.value
                                                                    })
                                                                }
                                                                required
                                                            />

                                                            <input
                                                                type="date"
                                                                value={editAssetData.assignedDate}
                                                                onChange={(e) =>
                                                                    setEditAssetData({
                                                                        ...editAssetData,
                                                                        assignedDate: e.target.value
                                                                    })
                                                                }
                                                                required
                                                            />

                                                            <select
                                                                value={editAssetData.status}
                                                                onChange={(e) =>
                                                                    setEditAssetData({
                                                                        ...editAssetData,
                                                                        status: e.target.value
                                                                    })
                                                                }
                                                            >
                                                                <option value="ACTIVE">
                                                                    Active
                                                                </option>
                                                                <option value="UNDER_MAINTENANCE">
                                                                    Under Maintenance
                                                                </option>
                                                            </select>

                                                        </div>

                                                        {editAssetError && (
                                                            <p className="assets-error">
                                                                {editAssetError}
                                                            </p>
                                                        )}

                                                        <div className="edit-asset-actions">

                                                            <button
                                                                type="submit"
                                                                disabled={updatingAsset}
                                                            >
                                                                {updatingAsset
                                                                    ? 'Updating...'
                                                                    : 'Save Changes'}
                                                            </button>

                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setEditingAsset(null);
                                                                    setEditAssetError('');
                                                                }}
                                                            >
                                                                Cancel
                                                            </button>

                                                        </div>
                                                    </form>
                                                )}

                                            </Fragment>
                                        ))}

                                    </div>
                                )}

                            </div>
                        )}

                        {/* Account Access Section */}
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
