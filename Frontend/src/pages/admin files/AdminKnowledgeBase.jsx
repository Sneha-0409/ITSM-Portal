import { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import './AdminKnowledgeBase.css';
import { formatISTDateTime } from '../../utils/dateUtils';

const API_URL = 'http://localhost:3000/api';

const initialArticles = [
    {
        id: 1,
        title: 'How to Reset SAP Password',
        category: 'SAP Support',
        officer: 'Officer 1',
        status: 'Published',
        publishedAt: '2026-12-20T10:30:00'
    },
    {
        id: 2,
        title: 'Network Connectivity Troubleshooting',
        category: 'Network',
        officer: 'Officer 2',
        status: 'Published'
    },
    {
        id: 3,
        title: 'How to Configure Official Email',
        category: 'Email Support',
        officer: 'Officer 3',
        status: 'Published'
    },
    {
        id: 4,
        title: 'Printer Installation Guide',
        category: 'Hardware',
        officer: 'Officer 1',
        status: 'Draft',
        publishedAt: null
    },
    {
        id: 5,
        title: 'VPN Access Instructions',
        category: 'Network',
        officer: 'Officer 2',
        status: 'Published'
    }
];

function AdminKnowledgeBase() {
    const { t, i18n } = useTranslation();

    const [searchTerm, setSearchTerm] = useState('');
    const [articles, setArticles] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingArticleId, setEditingArticleId] = useState(null);

    const [newArticle, setNewArticle] = useState({
        title: '',
        content: '',
        category: '',
        officer: '',
        status: 'Draft'
    });

    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedArticle, setSelectedArticle] = useState(null);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const token = localStorage.getItem('authToken');

                const response = await axios.get(
                    `${API_URL}/knowledge-base`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const formattedArticles = response.data.articles.map(article => ({
                    id: article.id,
                    title: article.title,
                    category: article.category,
                    officer: article.designatedOfficer || '',
                    status: article.isPublished ? 'Published' : 'Draft',
                    publishedAt: article.isPublished ? article.createdAt : null,
                    updatedAt: article.updatedAt,
                    content: article.content
                }));

                setArticles(formattedArticles);
            } catch (error) {
                console.error(
                    'Unable to fetch Knowledge Base articles:',
                    error.response?.data?.message || error.message
                );
            }
        };

        fetchArticles();
    }, []);

    const isHindi = i18n.language?.startsWith('hi');

    const getCategoryLabel = (category) => {
        const categoryKeys = {
            'SAP Support': 'sapSupport',
            Network: 'network',
            'Email Support': 'emailSupport',
            Hardware: 'hardware',
            Software: 'software',
            Others: 'others'
        };

        return categoryKeys[category]
            ? t(`admin.knowledgeBasePage.categories.${categoryKeys[category]}`)
            : category;
    };

    const getStatusLabel = (status) => {
        const statusKeys = {
            Published: 'published',
            Draft: 'draft'
        };

        return statusKeys[status]
            ? t(`admin.knowledgeBasePage.${statusKeys[status]}`)
            : status;
    };

    const formatDate = (date) => {
        if (!date) return '';

        return formatISTDateTime(date);
    };

    const filteredArticles = articles.filter((article) => {
        const matchesSearch =
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.officer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.category.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === 'All' ||
            article.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const totalArticles = articles.length;

    const totalCategories = new Set(
        articles.map((article) => article.category)
    ).size;

    const publishedArticles = articles.filter(
        (article) => article.status === 'Published'
    ).length;

    const handleSaveArticle = async () => {
        if (
            !newArticle.title.trim() ||
            !newArticle.content.trim() ||
            !newArticle.category ||
            !newArticle.officer ||
            !newArticle.status
        ) {
            alert(t('admin.knowledgeBasePage.fillAllFields'));
            return;
        }

        try {
            const token = localStorage.getItem('authToken');

            const articleData = {
                title: newArticle.title.trim(),
                content: newArticle.content.trim(),
                category: newArticle.category,
                designatedOfficer: newArticle.officer,
                isPublished: newArticle.status === 'Published'
            };

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            if (isEditing) {
                await axios.patch(
                    `${API_URL}/knowledge-base/${editingArticleId}`,
                    articleData,
                    config
                );
            } else {
                await axios.post(
                    `${API_URL}/knowledge-base`,
                    articleData,
                    config
                );
            }

            const response = await axios.get(
                `${API_URL}/knowledge-base`,
                config
            );

            const formattedArticles = response.data.articles.map(article => ({
                id: article.id,
                title: article.title,
                content: article.content,
                category: article.category,
                officer: article.designatedOfficer || '',
                status: article.isPublished ? 'Published' : 'Draft',
                publishedAt: article.isPublished ? article.createdAt : null,
                updatedAt: article.updatedAt
            }));

            setArticles(formattedArticles);

            setNewArticle({
                title: '',
                content: '',
                category: '',
                officer: '',
                status: 'Draft'
            });

            setIsEditing(false);
            setEditingArticleId(null);
            setShowAddForm(false);

            alert(
                isEditing
                    ? t('admin.knowledgeBasePage.articleUpdated')
                    : t('admin.knowledgeBasePage.articleAdded')
            );

        } catch (error) {
            console.error(
                'Unable to save article:',
                error.response?.data?.message || error.message
            );

            alert(
                error.response?.data?.message ||
                'Unable to save article. Please try again.'
            );
        }
    };

    const handleEditArticle = (article) => {
        setNewArticle({
            title: article.title,
            content: article.content || '',
            category: article.category,
            officer: article.officer,
            status: article.status
        });

        setEditingArticleId(article.id);
        setIsEditing(true);
        setShowAddForm(true);
    };

    const handleDeleteArticle = async (articleId) => {
        const confirmDelete = window.confirm(
            t('admin.knowledgeBasePage.confirmDelete')
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const token = localStorage.getItem('authToken');

            await axios.delete(
                `${API_URL}/knowledge-base/${articleId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setArticles((prevArticles) =>
                prevArticles.filter((article) => article.id !== articleId)
            );

            alert(t('admin.knowledgeBasePage.articleDeleted'));

        } catch (error) {
            console.error(
                'Unable to delete article:',
                error.response?.data?.message || error.message
            );

            alert(
                error.response?.data?.message ||
                'Unable to delete article. Please try again.'
            );
        }
    };

    const resetArticleForm = () => {
        setShowAddForm(false);
        setIsEditing(false);
        setEditingArticleId(null);

        setNewArticle({
            title: '',
            content: '',
            category: '',
            officer: '',
            status: 'Draft'
        });
    };

    return (
        <div className="admin-kb-page">

            <div className="admin-kb-header">
                <div>
                    <h1>{t('admin.knowledgeBasePage.title')}</h1>
                    <p>{t('admin.knowledgeBasePage.subtitle')}</p>
                </div>
            </div>

            <div className="admin-kb-summary">

                <div className="admin-kb-card">
                    <h3>{t('admin.knowledgeBasePage.totalArticles')}</h3>
                    <h2>{totalArticles}</h2>
                </div>

                <div className="admin-kb-card">
                    <h3>{t('admin.knowledgeBasePage.categoriesLabel')}</h3>
                    <h2>{totalCategories}</h2>
                </div>

                <div className="admin-kb-card">
                    <h3>{t('admin.knowledgeBasePage.publishedArticles')}</h3>
                    <h2>{publishedArticles}</h2>
                </div>

            </div>

            <div className="admin-kb-articles">

                <div className="admin-kb-section-header">
                    <div>
                        <h2>{t('admin.knowledgeBasePage.knowledgeArticles')}</h2>
                        <p>{t('admin.knowledgeBasePage.manageArticles')}</p>
                    </div>

                    <button
                        className="add-article-btn"
                        onClick={() => {
                            setIsEditing(false);
                            setEditingArticleId(null);
                            setNewArticle({
                                title: '',
                                content: '',
                                category: '',
                                officer: '',
                                status: 'Draft'
                            });
                            setShowAddForm(true);
                        }}
                    >
                        + {t('admin.knowledgeBasePage.addNewArticle')}
                    </button>
                </div>

                <div className="knowledge-search">
                    <input
                        type="text"
                        placeholder={t('admin.knowledgeBasePage.searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="knowledge-filter">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">
                            {t('admin.knowledgeBasePage.allCategories')}
                        </option>
                        <option value="SAP Support">SAP Support</option>
                        <option value="Network">Network</option>
                        <option value="Email Support">Email Support</option>
                        <option value="Hardware">Hardware</option>
                    </select>
                </div>

                {showAddForm && (
                    <div className="admin-kb-form">

                        <h3>
                            {isEditing
                                ? t('admin.knowledgeBasePage.editArticle')
                                : t('admin.knowledgeBasePage.addNewKnowledgeArticle')}
                        </h3>

                        <div className="admin-kb-form-group">
                            <label>
                                {t('admin.knowledgeBasePage.articleTitle')}
                            </label>

                            <input
                                type="text"
                                placeholder={t('admin.knowledgeBasePage.enterArticleTitle')}
                                value={newArticle.title}
                                onChange={(e) =>
                                    setNewArticle({
                                        ...newArticle,
                                        title: e.target.value
                                    })
                                }
                            />
                        </div>

                        <div className="admin-kb-form-group">
                            <label>Article Content</label>

                            <textarea
                                placeholder="Enter article content"
                                value={newArticle.content}
                                onChange={(e) =>
                                    setNewArticle({
                                        ...newArticle,
                                        content: e.target.value
                                    })
                                }
                                rows={5}
                            />
                        </div>

                        <div className="admin-kb-form-group">
                            <label>
                                {t('admin.knowledgeBasePage.category')}
                            </label>

                            <select
                                value={newArticle.category}
                                onChange={(e) =>
                                    setNewArticle({
                                        ...newArticle,
                                        category: e.target.value
                                    })
                                }
                            >
                                <option value="">
                                    {t('admin.knowledgeBasePage.selectCategory')}
                                </option>
                                <option value="SAP Support">SAP Support</option>
                                <option value="Email Support">Email Support</option>
                                <option value="Hardware">Hardware</option>
                                <option value="Software">Software</option>
                                <option value="Others">Others</option>
                            </select>
                        </div>

                        <div className="admin-kb-form-group">
                            <label>
                                {t('admin.knowledgeBasePage.designatedOfficer')}
                            </label>

                            <select
                                value={newArticle.officer}
                                onChange={(e) =>
                                    setNewArticle({
                                        ...newArticle,
                                        officer: e.target.value
                                    })
                                }
                            >
                                <option value="">
                                    {t('admin.knowledgeBasePage.selectDesignatedOfficer')}
                                </option>
                                <option value="Officer 1">Officer 1</option>
                                <option value="Officer 2">Officer 2</option>
                                <option value="Officer 3">Officer 3</option>
                            </select>
                        </div>

                        <div className="admin-kb-form-group">
                            <label>
                                {t('admin.knowledgeBasePage.status')}
                            </label>

                            <select
                                value={newArticle.status}
                                onChange={(e) =>
                                    setNewArticle({
                                        ...newArticle,
                                        status: e.target.value
                                    })
                                }
                            >
                                <option value="Draft">
                                    {t('admin.knowledgeBasePage.draft')}
                                </option>
                                <option value="Published">
                                    {t('admin.knowledgeBasePage.published')}
                                </option>
                            </select>
                        </div>

                        <div className="admin-kb-form-actions">

                            <button
                                type="button"
                                onClick={resetArticleForm}
                            >
                                {t('common.cancel')}
                            </button>

                            <button
                                type="button"
                                onClick={handleSaveArticle}
                            >
                                {isEditing
                                    ? t('admin.knowledgeBasePage.saveChanges')
                                    : t('admin.knowledgeBasePage.saveArticle')}
                            </button>

                        </div>
                    </div>
                )}

                <div className="admin-kb-table-container">

                    <table className="admin-kb-table">

                        <thead>
                            <tr>
                                <th>{t('admin.knowledgeBasePage.articleTitle')}</th>
                                <th>{t('admin.knowledgeBasePage.category')}</th>
                                <th>{t('admin.knowledgeBasePage.designatedOfficer')}</th>
                                <th>{t('admin.knowledgeBasePage.status')}</th>
                                <th>{t('common.actions')}</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredArticles.map((article) => (
                                <tr key={article.id}>

                                    <td>{article.title}</td>

                                    <td>{getCategoryLabel(article.category)}</td>

                                    <td>{article.officer}</td>

                                    <td>
                                        <span
                                            className={`admin-kb-status ${article.status === 'Published'
                                                ? 'published'
                                                : 'draft'
                                                }`}
                                            onClick={() => {
                                                if (article.status === 'Published') {
                                                    setSelectedArticle(article);
                                                }
                                            }}
                                            style={{
                                                cursor: article.status === 'Published'
                                                    ? 'pointer'
                                                    : 'default'
                                            }}
                                        >
                                            {getStatusLabel(article.status)}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="kb-edit-btn"
                                            onClick={() => handleEditArticle(article)}
                                        >
                                            {t('common.edit')}
                                        </button>

                                        <button
                                            className="kb-delete-btn"
                                            onClick={() => handleDeleteArticle(article.id)}
                                        >
                                            {t('common.delete')}
                                        </button>
                                    </td>

                                </tr>
                            ))}

                            {filteredArticles.length === 0 && (
                                <tr>
                                    <td colSpan="5">
                                        {t('admin.knowledgeBasePage.noArticlesFound')}
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

            </div>

            {selectedArticle && (
                <div className="kb-modal-overlay">

                    <div className="kb-published-modal">

                        <h2>
                            {t('admin.knowledgeBasePage.publicationDetails')}
                        </h2>

                        <p>
                            <strong>
                                {t('admin.knowledgeBasePage.article')}:
                            </strong>{' '}
                            {selectedArticle.title}
                        </p>

                        <p>
                            <strong>
                                {t('admin.knowledgeBasePage.category')}:
                            </strong>{' '}
                            {getCategoryLabel(selectedArticle.category)}
                        </p>

                        <p>
                            <strong>
                                {t('admin.knowledgeBasePage.designatedOfficer')}:
                            </strong>{' '}
                            {selectedArticle.officer}
                        </p>

                        <p>
                            <strong>
                                {t('admin.knowledgeBasePage.publishedOn')}:
                            </strong>{' '}
                            {selectedArticle.publishedAt
                                ? formatDate(selectedArticle.publishedAt)
                                : t('admin.knowledgeBasePage.notPublished')}
                        </p>

                        <p>
                            <strong>
                                {t('admin.knowledgeBasePage.lastUpdatedOn')}:
                            </strong>{' '}
                            {selectedArticle.updatedAt
                                ? formatDate(selectedArticle.updatedAt)
                                : t('admin.knowledgeBasePage.notUpdatedYet')}
                        </p>

                        <button
                            onClick={() => setSelectedArticle(null)}
                        >
                            {t('common.close')}
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}

export default AdminKnowledgeBase;