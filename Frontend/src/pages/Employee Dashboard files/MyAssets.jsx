
// import './MyAssets.css';
// import { assets } from '../../data/assets.js';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';

// function MyAssets() {
//     const navigate = useNavigate();
//     const { t } = useTranslation();

//     const getAssetStatus = (status) => {
//         const statusKeys = {
//             Active: 'employee.active',
//             'Under Maintenance': 'employee.underMaintenance'
//         };

//         return t(statusKeys[status] || status);
//     };

//     return (
//         <div className="my-assets-page">

//             <div className="my-assets-heading">
//                 <h1>{t('employee.myAssets')}</h1>
//                 <p>{t('employee.myAssetsSubtitle')}</p>
//             </div>

//             <div className="asset-summary">

//                 <div className="asset-summary-card">
//                     <h3>{t('employee.totalAssets')}</h3>
//                     <h2>4</h2>
//                 </div>

//                 <div className="asset-summary-card">
//                     <h3>{t('employee.activeAssets')}</h3>
//                     <h2>3</h2>
//                 </div>

//                 <div className="asset-summary-card">
//                     <h3>{t('employee.underMaintenance')}</h3>
//                     <h2>1</h2>
//                 </div>

//             </div>

//             <div className="assigned-assets-card">

//                 <div className="assigned-assets-heading">
//                     <h2>{t('employee.assignedAssets')}</h2>
//                     <p>{t('employee.assignedAssetsSubtitle')}</p>
//                 </div>

//                 <div className="assets-table-container">
//                     <table className="assets-table">

//                         <thead>
//                             <tr>
//                                 <th>{t('employee.assetId')}</th>
//                                 <th>{t('employee.assetName')}</th>
//                                 <th>{t('employee.serialNumber')}</th>
//                                 <th>{t('employee.assignedDate')}</th>
//                                 <th>{t('common.status')}</th>
//                                 <th>{t('common.actions')}</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {assets.map((asset) => (
//                                 <tr key={asset.id}>
//                                     <td>{asset.id}</td>
//                                     <td>{asset.name}</td>
//                                     <td>{asset.serialNumber}</td>
//                                     <td>{asset.assignedDate}</td>

//                                     <td>
//                                         <span
//                                             className={`asset-status ${asset.status.toLowerCase().replace(' ', '-')}`}
//                                         >
//                                             {getAssetStatus(asset.status)}
//                                         </span>
//                                     </td>

//                                     <td>
//                                         <button
//                                             className="view-asset-btn"
//                                             onClick={() =>
//                                                 navigate(`/my-assets/${asset.id}`)
//                                             }
//                                         >
//                                             {t('employee.viewAssetDetails')}
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>

//                     </table>
//                 </div>

//             </div>

//         </div>
//     );
// }

// export default MyAssets;



import './MyAssets.css';
import { assets } from '../../data/assets.js';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function MyAssets() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    // Get the currently logged-in employee
    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    // Get only assets assigned to this employee
    const employeeAssets = assets.filter(
        (asset) => asset.employeeEid === currentUser?.eid
    );

    // Calculate summary dynamically
    const totalAssets = employeeAssets.length;

    const activeAssets = employeeAssets.filter(
        (asset) => asset.status === 'Active'
    ).length;

    const maintenanceAssets = employeeAssets.filter(
        (asset) => asset.status === 'Under Maintenance'
    ).length;

    // Translate asset status
    const getAssetStatus = (status) => {
        const statusKeys = {
            Active: 'employee.active',
            'Under Maintenance': 'employee.underMaintenance'
        };

        return t(statusKeys[status] || status);
    };

    return (
        <div className="my-assets-page">

            <div className="my-assets-heading">
                <h1>{t('employee.myAssets')}</h1>
                <p>{t('employee.myAssetsSubtitle')}</p>
            </div>

            {/* Dynamic Summary Cards */}
            <div className="asset-summary">

                <div className="asset-summary-card">
                    <h3>{t('employee.totalAssets')}</h3>
                    <h2>{totalAssets}</h2>
                </div>

                <div className="asset-summary-card">
                    <h3>{t('employee.activeAssets')}</h3>
                    <h2>{activeAssets}</h2>
                </div>

                <div className="asset-summary-card">
                    <h3>{t('employee.underMaintenance')}</h3>
                    <h2>{maintenanceAssets}</h2>
                </div>

            </div>

            {/* Assigned Assets Table */}
            <div className="assigned-assets-card">

                <div className="assigned-assets-heading">
                    <h2>{t('employee.assignedAssets')}</h2>
                    <p>{t('employee.assignedAssetsSubtitle')}</p>
                </div>

                <div className="assets-table-container">

                    <table className="assets-table">

                        <thead>
                            <tr>
                                <th>{t('employee.assetId')}</th>
                                <th>{t('employee.assetName')}</th>
                                <th>{t('employee.serialNumber')}</th>
                                <th>{t('employee.assignedDate')}</th>
                                <th>{t('common.status')}</th>
                                <th>{t('common.actions')}</th>
                            </tr>
                        </thead>

                        <tbody>

                            {employeeAssets.length > 0 ? (

                                employeeAssets.map((asset) => (
                                    <tr key={asset.id}>

                                        <td>{asset.id}</td>

                                        <td>{asset.name}</td>

                                        <td>{asset.serialNumber}</td>

                                        <td>{asset.assignedDate}</td>

                                        <td>
                                            <span
                                                className={`asset-status ${asset.status.toLowerCase().replace(' ', '-')}`}
                                            >
                                                {getAssetStatus(asset.status)}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-asset-btn"
                                                onClick={() =>
                                                    navigate(
                                                        `/my-assets/${asset.id}`
                                                    )
                                                }
                                            >
                                                {t('employee.viewAssetDetails')}
                                            </button>
                                        </td>

                                    </tr>
                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6" style={{
                                        textAlign: 'center',
                                        padding: '30px'
                                    }}>
                                        No assets have been assigned to you yet.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default MyAssets;
