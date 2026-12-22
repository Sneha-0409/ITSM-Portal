import { useState } from 'react';
import './AdminAnnouncements.css';

const initialAnnouncements = [
    {
        id: 1,
        title: 'Scheduled Server Maintenance',
        category: 'IT Maintenance',
        status: 'Published',
        publishedAt: '2026-12-20T10:00:00'
    },
    {
        id: 2,
        title: 'New Employee Email Guidelines',
        category: 'IT Guidelines',
        status: 'Published',
        publishedAt: '2026-12-18T11:30:00'
    },
    {
        id: 3,
        title: 'Network Upgrade Notification',
        category: 'Network',
        status: 'Draft',
        publishedAt: null
    }
];

function AdminAnnouncements() {

    const [announcements, setAnnouncements] = useState(initialAnnouncements);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingAnnouncementId, setEditingAnnouncementId] = useState(null);

    //summary calculations
    const totalAnnouncements = announcements.length;

    const publishedAnnouncements = announcements.filter(
        (announcement) => announcement.status === 'Published'
    ).length;

    const draftAnnouncements = announcements.filter(
        (announcement) => announcement.status === 'Draft'
    ).length;

    const filteredAnnouncements = announcements.filter((announcement) => {
        const matchesSearch = announcement.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesStatus =
            selectedStatus === 'All' ||
            announcement.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    const handleSaveAnnouncement = () => {

        if (!newAnnouncement.title.trim() || !newAnnouncement.category) {
            alert('Please fill in all required fields.');
            return;
        }

        if (isEditing) {
            setAnnouncements((prevAnnouncements) =>
                prevAnnouncements.map((announcement) =>
                    announcement.id === editingAnnouncementId
                        ? {
                            ...announcement,
                            title: newAnnouncement.title.trim(),
                            category: newAnnouncement.category,
                            status: newAnnouncement.status,
                            publishedAt:
                                newAnnouncement.status === 'Published'
                                    ? announcement.publishedAt || new Date().toISOString()
                                    : null
                        }
                        : announcement
                )
            );
        } else {
            const announcement = {
                id: Date.now(),
                title: newAnnouncement.title.trim(),
                category: newAnnouncement.category,
                status: newAnnouncement.status,
                publishedAt: newAnnouncement.status === 'Published'
                    ? new Date().toISOString()
                    : null
            };

            setAnnouncements((prevAnnouncements) => [
                announcement,
                ...prevAnnouncements
            ]);
        }

        setNewAnnouncement({
            title: '',
            category: '',
            status: 'Draft'
        });

        setIsEditing(false);
        setEditingAnnouncementId(null);
        setShowForm(false);
    };

    const handleEditAnnouncement = (announcement) => {
        setNewAnnouncement({
            title: announcement.title,
            category: announcement.category,
            status: announcement.status
        });

        setEditingAnnouncementId(announcement.id);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleDeleteAnnouncement = (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this announcement?'
        );

        if (!confirmDelete) return;

        setAnnouncements((prevAnnouncements) =>
            prevAnnouncements.filter(
                (announcement) => announcement.id !== id
            )
        );
    };

    const [newAnnouncement, setNewAnnouncement] = useState({
        title: '',
        category: '',
        status: 'Draft'
    });

    return (
        <div className="admin-announcements-page">
            <div className="admin-announcements-header">
                <div>
                    <h1>Announcements</h1>
                    <p>Manage important notices and updates for employees.</p>
                </div>
            </div>

            <div className="admin-announcements-summary">

                <div className="announcement-summary-card">
                    <h3>Total Announcements</h3>
                    <h2>{totalAnnouncements}</h2>
                </div>

                <div className="announcement-summary-card">
                    <h3>Published</h3>
                    <h2>{publishedAnnouncements}</h2>
                </div>

                <div className="announcement-summary-card">
                    <h3>Drafts</h3>
                    <h2>{draftAnnouncements}</h2>
                </div>

            </div>

            <div className="admin-announcements-section">

                <div className="announcements-section-header">

                    <div>
                        <h2>All Announcements</h2>
                        <p>Manage notices and updates shared with employees.</p>
                    </div>

                    <button
                        className="add-announcement-btn"
                        onClick={() => setShowForm(true)}
                    >
                        + Add New Announcement
                    </button>

                </div>

                {showForm && (
                    <div className="announcement-form">

                        <h2>{isEditing ? 'Edit Announcement' : 'Add New Announcement'}</h2>

                        <label>Announcement Title</label>
                        <input
                            type="text"
                            placeholder="Enter announcement title"
                            value={newAnnouncement.title}
                            onChange={(e) =>
                                setNewAnnouncement({
                                    ...newAnnouncement,
                                    title: e.target.value
                                })
                            }
                        />

                        <label>Category</label>
                        <select
                            value={newAnnouncement.category}
                            onChange={(e) =>
                                setNewAnnouncement({
                                    ...newAnnouncement,
                                    category: e.target.value
                                })
                            }
                        >
                            <option value="">Select Category</option>
                            <option value="IT Maintenance">IT Maintenance</option>
                            <option value="IT Guidelines">IT Guidelines</option>
                            <option value="Network">Network</option>
                            <option value="Security">Security</option>
                            <option value="General">General</option>
                        </select>

                        <label>Status</label>
                        <select
                            value={newAnnouncement.status}
                            onChange={(e) =>
                                setNewAnnouncement({
                                    ...newAnnouncement,
                                    status: e.target.value
                                })
                            }
                        >
                            <option value="Draft">Draft</option>
                            <option value="Published">Published</option>
                        </select>

                        <div className="announcement-form-actions">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false);
                                    setIsEditing(false);
                                    setEditingAnnouncementId(null);
                                    setNewAnnouncement({
                                        title: '',
                                        category: '',
                                        status: 'Draft'
                                    });
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleSaveAnnouncement}
                            >
                                {isEditing ? 'Update Announcement' : 'Save Announcement'}
                            </button>
                        </div>

                    </div>
                )}

                <div className="announcements-controls">

                    <input
                        type="text"
                        placeholder="Search announcements..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                    </select>

                </div>

                <div className="announcements-table-container">

                    <table className="announcements-table">

                        <thead>
                            <tr>
                                <th>Announcement Title</th>
                                <th>Category</th>
                                <th>Published On</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredAnnouncements.map((announcement) => (
                                <tr key={announcement.id}>
                                    <td>{announcement.title}</td>
                                    <td>{announcement.category}</td>
                                    <td>
                                        {announcement.publishedAt
                                            ? new Date(announcement.publishedAt).toLocaleString('en-IN')
                                            : '-'}
                                    </td>
                                    <td>
                                        <span className={`announcement-status ${announcement.status === 'Published'
                                            ? 'published'
                                            : 'draft'
                                            }`}>
                                            {announcement.status}
                                        </span>
                                    </td>
                                    <td className="announcement-actions">
                                        <button
                                            className="edit-announcement-btn"
                                            onClick={() => handleEditAnnouncement(announcement)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-announcement-btn"
                                            onClick={() => handleDeleteAnnouncement(announcement.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredAnnouncements.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="no-announcements">
                                        No announcements found.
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

export default AdminAnnouncements;