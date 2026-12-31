import { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import './AdminAnnouncements.css';
import { formatISTDateTime } from '../../utils/dateUtils';

const API_URL = 'http://localhost:3000/api';

function AdminAnnouncements() {
    const { t, i18n } = useTranslation();

    const [announcements, setAnnouncements] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingAnnouncementId, setEditingAnnouncementId] = useState(null);

    const [newAnnouncement, setNewAnnouncement] = useState({
        title: '',
        category: '',
        status: 'Draft'
    });

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const token = localStorage.getItem('authToken');

                const response = await axios.get(
                    `${API_URL}/announcements`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const formattedAnnouncements = response.data.announcements.map(
                    (announcement) => ({
                        id: announcement.id,
                        title: announcement.title,
                        category: announcement.category,
                        status: announcement.isPublished ? 'Published' : 'Draft',
                        publishedAt: announcement.publishedAt
                    })
                );

                setAnnouncements(formattedAnnouncements);
            } catch (error) {
                console.error('Fetch announcements error:', error);
            }
        };

        fetchAnnouncements();
    }, []);

    const isHindi = i18n.language?.startsWith('hi');

    const getCategoryLabel = (category) => {
        const categoryKeys = {
            'IT Maintenance': 'itMaintenance',
            'IT Guidelines': 'itGuidelines',
            Network: 'network',
            Security: 'security',
            General: 'general'
        };

        return categoryKeys[category]
            ? t(`admin.announcementsPage.categories.${categoryKeys[category]}`)
            : category;
    };

    const getStatusLabel = (status) => {
        const statusKeys = {
            Published: 'published',
            Draft: 'draft'
        };

        return statusKeys[status]
            ? t(`admin.announcementsPage.${statusKeys[status]}`)
            : status;
    };

    const formatDate = (date) => {
        if (!date) return '-';

        return formatISTDateTime(date);
    };

    // Summary calculations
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


    const handleSaveAnnouncement = async () => {
        if (!newAnnouncement.title.trim() || !newAnnouncement.category) {
            alert(t('admin.announcementsPage.fillRequiredFields'));
            return;
        }

        try {
            const token = localStorage.getItem('authToken');

            const announcementData = {
                title: newAnnouncement.title.trim(),
                category: newAnnouncement.category,
                isPublished: newAnnouncement.status === 'Published'
            };

            if (isEditing) {
                await axios.patch(
                    `${API_URL}/announcements/${editingAnnouncementId}`,
                    announcementData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            } else {
                await axios.post(
                    `${API_URL}/announcements`,
                    announcementData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            }

            const response = await axios.get(
                `${API_URL}/announcements`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAnnouncements(
                response.data.announcements.map((announcement) => ({
                    id: announcement.id,
                    title: announcement.title,
                    category: announcement.category,
                    status: announcement.isPublished ? 'Published' : 'Draft',
                    publishedAt: announcement.publishedAt
                }))
            );

            setNewAnnouncement({
                title: '',
                category: '',
                status: 'Draft'
            });

            setIsEditing(false);
            setEditingAnnouncementId(null);
            setShowForm(false);

        } catch (error) {
            console.error('Save announcement error:', error);
            alert(
                error.response?.data?.message ||
                'Unable to save announcement.'
            );
        }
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


    const handleDeleteAnnouncement = async (id) => {
        const confirmDelete = window.confirm(
            t('admin.announcementsPage.confirmDelete')
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem('authToken');

            await axios.delete(
                `${API_URL}/announcements/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAnnouncements((prevAnnouncements) =>
                prevAnnouncements.filter(
                    (announcement) => announcement.id !== id
                )
            );

        } catch (error) {
            console.error('Delete announcement error:', error);

            alert(
                error.response?.data?.message ||
                'Unable to delete announcement.'
            );
        }
    };

    const resetAnnouncementForm = () => {
        setShowForm(false);
        setIsEditing(false);
        setEditingAnnouncementId(null);

        setNewAnnouncement({
            title: '',
            category: '',
            status: 'Draft'
        });
    };

    return (
        <div className="admin-announcements-page">

            <div className="admin-announcements-header">
                <div>
                    <h1>{t('admin.announcementsPage.title')}</h1>
                    <p>{t('admin.announcementsPage.subtitle')}</p>
                </div>
            </div>

            <div className="admin-announcements-summary">

                <div className="announcement-summary-card">
                    <h3>{t('admin.announcementsPage.totalAnnouncements')}</h3>
                    <h2>{totalAnnouncements}</h2>
                </div>

                <div className="announcement-summary-card">
                    <h3>{t('admin.announcementsPage.published')}</h3>
                    <h2>{publishedAnnouncements}</h2>
                </div>

                <div className="announcement-summary-card">
                    <h3>{t('admin.announcementsPage.drafts')}</h3>
                    <h2>{draftAnnouncements}</h2>
                </div>

            </div>

            <div className="admin-announcements-section">

                <div className="announcements-section-header">

                    <div>
                        <h2>{t('admin.announcementsPage.allAnnouncements')}</h2>
                        <p>{t('admin.announcementsPage.manageAnnouncements')}</p>
                    </div>

                    <button
                        className="add-announcement-btn"
                        onClick={() => {
                            setIsEditing(false);
                            setEditingAnnouncementId(null);
                            setNewAnnouncement({
                                title: '',
                                category: '',
                                status: 'Draft'
                            });
                            setShowForm(true);
                        }}
                    >
                        + {t('admin.announcementsPage.addNewAnnouncement')}
                    </button>

                </div>

                {showForm && (
                    <div className="announcement-form">

                        <h2>
                            {isEditing
                                ? t('admin.announcementsPage.editAnnouncement')
                                : t('admin.announcementsPage.addNewAnnouncement')}
                        </h2>

                        <label>
                            {t('admin.announcementsPage.announcementTitle')}
                        </label>

                        <input
                            type="text"
                            placeholder={t('admin.announcementsPage.enterAnnouncementTitle')}
                            value={newAnnouncement.title}
                            onChange={(e) =>
                                setNewAnnouncement({
                                    ...newAnnouncement,
                                    title: e.target.value
                                })
                            }
                        />

                        <label>
                            {t('admin.announcementsPage.category')}
                        </label>

                        <select
                            value={newAnnouncement.category}
                            onChange={(e) =>
                                setNewAnnouncement({
                                    ...newAnnouncement,
                                    category: e.target.value
                                })
                            }
                        >
                            <option value="">
                                {t('admin.announcementsPage.selectCategory')}
                            </option>
                            <option value="IT Maintenance">IT Maintenance</option>
                            <option value="IT Guidelines">IT Guidelines</option>
                            <option value="Network">Network</option>
                            <option value="Security">Security</option>
                            <option value="General">General</option>
                        </select>

                        <label>
                            {t('admin.announcementsPage.status')}
                        </label>

                        <select
                            value={newAnnouncement.status}
                            onChange={(e) =>
                                setNewAnnouncement({
                                    ...newAnnouncement,
                                    status: e.target.value
                                })
                            }
                        >
                            <option value="Draft">
                                {t('admin.announcementsPage.draft')}
                            </option>
                            <option value="Published">
                                {t('admin.announcementsPage.published')}
                            </option>
                        </select>

                        <div className="announcement-form-actions">

                            <button
                                type="button"
                                onClick={resetAnnouncementForm}
                            >
                                {t('common.cancel')}
                            </button>

                            <button
                                type="button"
                                onClick={handleSaveAnnouncement}
                            >
                                {isEditing
                                    ? t('admin.announcementsPage.updateAnnouncement')
                                    : t('admin.announcementsPage.saveAnnouncement')}
                            </button>

                        </div>

                    </div>
                )}

                <div className="announcements-controls">

                    <input
                        type="text"
                        placeholder={t('admin.announcementsPage.searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                        <option value="All">
                            {t('admin.announcementsPage.allStatuses')}
                        </option>
                        <option value="Published">
                            {t('admin.announcementsPage.published')}
                        </option>
                        <option value="Draft">
                            {t('admin.announcementsPage.draft')}
                        </option>
                    </select>

                </div>

                <div className="announcements-table-container">

                    <table className="announcements-table">

                        <thead>
                            <tr>
                                <th>{t('admin.announcementsPage.announcementTitle')}</th>
                                <th>{t('admin.announcementsPage.category')}</th>
                                <th>{t('admin.announcementsPage.publishedOn')}</th>
                                <th>{t('admin.announcementsPage.status')}</th>
                                <th>{t('common.actions')}</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredAnnouncements.map((announcement) => (
                                <tr key={announcement.id}>

                                    <td>{announcement.title}</td>

                                    <td>{getCategoryLabel(announcement.category)}</td>

                                    <td>
                                        {formatDate(announcement.publishedAt)}
                                    </td>

                                    <td>
                                        <span
                                            className={`announcement-status ${announcement.status === 'Published'
                                                    ? 'published'
                                                    : 'draft'
                                                }`}
                                        >
                                            {getStatusLabel(announcement.status)}
                                        </span>
                                    </td>

                                    <td className="announcement-actions">

                                        <button
                                            className="edit-announcement-btn"
                                            onClick={() => handleEditAnnouncement(announcement)}
                                        >
                                            {t('common.edit')}
                                        </button>

                                        <button
                                            className="delete-announcement-btn"
                                            onClick={() => handleDeleteAnnouncement(announcement.id)}
                                        >
                                            {t('common.delete')}
                                        </button>

                                    </td>

                                </tr>
                            ))}

                            {filteredAnnouncements.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="no-announcements">
                                        {t('admin.announcementsPage.noAnnouncementsFound')}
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