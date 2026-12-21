import { useParams, useNavigate } from 'react-router-dom';
import { assets } from '../../data/assets.js';
import './AssetDetails.css';

function AssetDetails() {

    const { assetId } = useParams();
    const navigate = useNavigate();

    // Find the asset matching the ID in the URL
    const asset = assets.find((item) => item.id === assetId);

    if (!asset) {
        return (
            <div className="asset-not-found">
                <h2>Asset Not Found</h2>
                <button onClick={() => navigate('/my-assets')}>
                    Back to My Assets
                </button>
            </div>
        );
    }

    return (
        <div className="asset-details-page">

            <div className="asset-details-heading">
                <div>
                    <h1>{asset.name}</h1>
                    <p>Asset ID: {asset.id}</p>
                </div>

                <button
                    onClick={() => navigate('/my-assets')}
                    className="back-assets-btn"
                >
                    Back to My Assets
                </button>
            </div>

            <div className="asset-information-card">
                <h2>Asset Information</h2>

                <div className="asset-info-grid">

                    <div className="asset-info-item">
                        <label>Asset ID</label>
                        <p>{asset.id}</p>
                    </div>

                    <div className="asset-info-item">
                        <label>Asset Name</label>
                        <p>{asset.name}</p>
                    </div>

                    <div className="asset-info-item">
                        <label>Serial Number</label>
                        <p>{asset.serialNumber}</p>
                    </div>

                    <div className="asset-info-item">
                        <label>Assigned Date</label>
                        <p>{asset.assignedDate}</p>
                    </div>

                    <div className="asset-info-item">
                        <label>Asset Status</label>
                        <p>{asset.status}</p>
                    </div>

                </div>
            </div>

        </div>
    );
}

export default AssetDetails;