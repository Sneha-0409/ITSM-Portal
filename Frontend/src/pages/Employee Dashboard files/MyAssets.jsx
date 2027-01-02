
import './MyAssets.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';

function MyAssets() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAssets = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get('/assets/my-assets');

                setAssets(response.data.assets || []);

            } catch (error) {
                console.error('Error fetching assets:', error);

                setError(
                    error.response?.data?.message ||
                    'Unable to fetch your assets. Please try again.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchAssets();
    }, []);

    const totalAssets = assets.length;

    const activeAssets = assets.filter(
        (asset) => asset.status === 'ACTIVE'
    ).length;

    const maintenanceAssets = assets.filter(
        (asset) => asset.status === 'UNDER_MAINTENANCE'
    ).length;

    const getAssetStatus = (status) => {
        const statusKeys = {
            ACTIVE: 'employee.active',
            UNDER_MAINTENANCE: 'employee.underMaintenance'
        };

        return t(statusKeys[status] || status);
    };

    return (
        <div className="my-assets-page">

            <div className="my-assets-heading">
                <h1>{t('employee.myAssets')}</h1>
                <p>{t('employee.myAssetsSubtitle')}</p>
            </div>

            {/* Summary Cards */}
            <div className="asset-summary">

                <div className="asset-summary-card">
                    <h3>{t('employee.totalAssets')}</h3>
                    <h2>{loading ? '...' : totalAssets}</h2>
                </div>

                <div className="asset-summary-card">
                    <h3>{t('employee.activeAssets')}</h3>
                    <h2>{loading ? '...' : activeAssets}</h2>
                </div>

                <div className="asset-summary-card">
                    <h3>{t('employee.underMaintenance')}</h3>
                    <h2>{loading ? '...' : maintenanceAssets}</h2>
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

                            {loading ? (

                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>
                                        Loading assets...
                                    </td>
                                </tr>

                            ) : error ? (

                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '30px', color: '#d93025' }}>
                                        {error}
                                    </td>
                                </tr>

                            ) : assets.length > 0 ? (

                                assets.map((asset) => (
                                    <tr key={asset.id}>

                                        <td>{asset.assetTag}</td>

                                        <td>{asset.name}</td>

                                        <td>{asset.serialNumber}</td>

                                        <td>
                                            {new Date(asset.assignedDate).toLocaleDateString('en-CA')}
                                        </td>

                                        <td>
                                            <span
                                                className={`asset-status ${asset.status === 'ACTIVE'
                                                    ? 'active'
                                                    : 'under-maintenance'
                                                    }`}
                                            >
                                                {getAssetStatus(asset.status)}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-asset-btn"
                                                onClick={() =>
                                                    navigate(`/my-assets/${asset.assetTag}`)
                                                }
                                            >
                                                {t('employee.viewAssetDetails')}
                                            </button>
                                        </td>

                                    </tr>
                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>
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
