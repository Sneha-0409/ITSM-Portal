
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import api from '../../services/api';
import './AssetDetails.css';

function AssetDetails() {
    const { assetId } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const [asset, setAsset] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch asset details from PostgreSQL
    useEffect(() => {
        const fetchAssetDetails = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get(
                    `/assets/${encodeURIComponent(assetId)}`
                );

                setAsset(response.data.asset);

            } catch (error) {
                console.error('Error fetching asset details:', error);

                if (error.response?.status === 404) {
                    setError('notFound');
                } else {
                    setError(
                        error.response?.data?.message ||
                        'Unable to fetch asset details.'
                    );
                }

            } finally {
                setLoading(false);
            }
        };

        fetchAssetDetails();
    }, [assetId]);

    // Translate asset status
    const getAssetStatus = (status) => {
        const statusKeys = {
            ACTIVE: 'employee.active',
            UNDER_MAINTENANCE: 'employee.underMaintenance'
        };

        return t(statusKeys[status] || status, {
            defaultValue: status
        });
    };

    // Loading state
    if (loading) {
        return (
            <div className="asset-not-found">
                <h2>Loading asset details...</h2>
            </div>
        );
    }

    // Error or asset not found
    if (error || !asset) {
        return (
            <div className="asset-not-found">
                <h2>
                    {error === 'notFound'
                        ? t('employee.assetNotFound')
                        : error}
                </h2>

                <button onClick={() => navigate('/my-assets')}>
                    {t('employee.backToMyAssets')}
                </button>
            </div>
        );
    }

    return (
        <div className="asset-details-page">

            <div className="asset-details-heading">
                <div>
                    <h1>{asset.name}</h1>
                    <p>
                        {t('employee.assetId')}: {asset.assetTag}
                    </p>
                </div>

                <button
                    onClick={() => navigate('/my-assets')}
                    className="back-assets-btn"
                >
                    {t('employee.backToMyAssets')}
                </button>
            </div>

            <div className="asset-information-card">
                <h2>{t('employee.assetInformation')}</h2>

                <div className="asset-info-grid">

                    <div className="asset-info-item">
                        <label>{t('employee.assetId')}</label>
                        <p>{asset.assetTag}</p>
                    </div>

                    <div className="asset-info-item">
                        <label>{t('employee.assetName')}</label>
                        <p>{asset.name}</p>
                    </div>

                    <div className="asset-info-item">
                        <label>{t('employee.serialNumber')}</label>
                        <p>{asset.serialNumber}</p>
                    </div>

                    <div className="asset-info-item">
                        <label>{t('employee.assignedDate')}</label>
                        <p>
                            {new Date(asset.assignedDate).toLocaleDateString('en-CA')}
                        </p>
                    </div>

                    <div className="asset-info-item">
                        <label>{t('employee.assetStatus')}</label>
                        <p>{getAssetStatus(asset.status)}</p>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default AssetDetails;
