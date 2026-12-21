import './MyAssets.css';
import { assets } from '../../data/assets.js';
import { useNavigate } from 'react-router-dom';

function MyAssets() {
    const navigate = useNavigate();

    return (
        <div className="my-assets-page">

            {/* Page Heading */}
            <div className="my-assets-heading">
                <h1>My Assets</h1>
                <p>View and manage IT assets assigned to you.</p>
            </div>

            {/* Asset Summary */}
            <div className="asset-summary">

                <div className="asset-summary-card">
                    <h3>Total Assets</h3>
                    <h2>4</h2>
                </div>

                <div className="asset-summary-card">
                    <h3>Active Assets</h3>
                    <h2>3</h2>
                </div>

                <div className="asset-summary-card">
                    <h3>Under Maintenance</h3>
                    <h2>1</h2>
                </div>

            </div>

            {/* Assigned Assets */}
            <div className="assigned-assets-card">

                <div className="assigned-assets-heading">
                    <h2>Assigned Assets</h2>
                    <p>Details of IT equipment assigned to you.</p>
                </div>

                <div className="assets-table-container">
                    <table className="assets-table">

                        <thead>
                            <tr>
                                <th>Asset ID</th>
                                <th>Asset Name</th>
                                <th>Serial Number</th>
                                <th>Assigned Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {assets.map((asset) => (
                                <tr key={asset.id}>
                                    <td>{asset.id}</td>
                                    <td>{asset.name}</td>
                                    <td>{asset.serialNumber}</td>
                                    <td>{asset.assignedDate}</td>
                                    <td>
                                        <span className={`asset-status ${asset.status.toLowerCase().replace(' ', '-')}`}>
                                            {asset.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="view-asset-btn"
                                            onClick={() => navigate(`/my-assets/${asset.id}`)}
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

            </div>

        </div>
    );
}

export default MyAssets;