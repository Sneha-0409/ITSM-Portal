
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { assets } from '../../data/assets.js';
import './AssetDetails.css';

function AssetDetails() {
    const { assetId } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    // Find the asset matching the ID in the URL
    const currentUser = JSON.parse(
        localStorage.getItem('currentUser') || 'null'
    );

    const asset = assets.find(
        (item) =>
            item.id === assetId &&
            item.employeeEid === currentUser?.eid
    );

    if (!asset) {
        return (
            <div className="asset-not-found">
                <h2>{t('employee.assetNotFound')}</h2>
                <button onClick={() => navigate('/my-assets')}>
                    {t('employee.backToMyAssets')}
                </button>
            </div>
        );
    }

    const getAssetStatus = (status) => {
        const statusKeys = {
            Active: 'employee.active',
            'Under Maintenance': 'employee.underMaintenance'
        };

        return t(statusKeys[status] || status, {
            defaultValue: status
        });
    };

    return (
        <div className="asset-details-page">

            <div className="asset-details-heading">
                <div>
                    <h1>{asset.name}</h1>
                    <p>{t('employee.assetId')}: {asset.id}</p>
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
                        <p>{asset.id}</p>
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
                        <p>{asset.assignedDate}</p>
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
