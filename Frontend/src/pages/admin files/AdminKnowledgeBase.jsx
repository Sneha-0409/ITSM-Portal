import { useState } from 'react';
import './AdminKnowledgeBase.css';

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
        status: 'Published',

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

    const [searchTerm, setSearchTerm] = useState('');
    const [articles, setArticles] = useState(initialArticles);
    const [showAddForm, setShowAddForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingArticleId, setEditingArticleId] = useState(null);
    const [newArticle, setNewArticle] = useState({
        title: '',
        category: '',
        officer: '',
        status: 'Draft'
    });
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedArticle, setSelectedArticle] = useState(null);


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

    const handleSaveArticle = () => {
        if (
            !newArticle.title.trim() ||
            !newArticle.category ||
            !newArticle.officer ||
            !newArticle.status
        ) {
            alert('Please fill in all the fields.');
            return;
        }

        if (isEditing) {
            setArticles((prevArticles) =>
                prevArticles.map((article) => {
                    if (article.id === editingArticleId) {
                        return {
                            ...article,
                            title: newArticle.title.trim(),
                            category: newArticle.category,
                            officer: newArticle.officer,
                            status: newArticle.status,

                            publishedAt:
                                article.status === 'Published'
                                    ? article.publishedAt
                                    : newArticle.status === 'Published'
                                        ? new Date().toISOString()
                                        : null,

                            updatedAt: new Date().toISOString()
                        };
                    }

                    return article;
                })
            );
        } else {
            const articleToAdd = {
                id: Date.now(),
                title: newArticle.title.trim(),
                category: newArticle.category,
                officer: newArticle.officer,
                status: newArticle.status,
                publishedAt: newArticle.status === 'Published'
                    ? new Date().toISOString()
                    : null,
                updatedAt: null
            };

            setArticles((prevArticles) => [...prevArticles, articleToAdd]);
        }

        setNewArticle({
            title: '',
            category: '',
            officer: '',
            status: 'Draft'
        });

        setIsEditing(false);
        setEditingArticleId(null);
        setShowAddForm(false);

        alert(isEditing
            ? 'Article updated successfully!'
            : 'Article added successfully!'
        );
    };

    const handleEditArticle = (article) => {
        setNewArticle({
            title: article.title,
            category: article.category,
            officer: article.officer,
            status: article.status
        });

        setEditingArticleId(article.id);
        setIsEditing(true);
        setShowAddForm(true);
    };

    const handleDeleteArticle = (articleId) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this knowledge article?'
        );

        if (!confirmDelete) {
            return;
        }

        setArticles((prevArticles) =>
            prevArticles.filter((article) => article.id !== articleId)
        );

        alert('Article deleted successfully!');
    };

    return (
        <div className="admin-kb-page">

            <div className="admin-kb-header">
                <div>
                    <h1>Knowledge Base</h1>
                    <p>Manage knowledge articles and employee support resources.</p>
                </div>
            </div>

            <div className="admin-kb-summary">

                <div className="admin-kb-card">
                    <h3>Total Articles</h3>
                    <h2>{totalArticles}</h2>
                </div>

                <div className="admin-kb-card">
                    <h3>Categories</h3>
                    <h2>{totalCategories}</h2>
                </div>

                <div className="admin-kb-card">
                    <h3>Published Articles</h3>
                    <h2>{publishedArticles}</h2>
                </div>

            </div>

            <div className="admin-kb-articles">

                <div className="admin-kb-section-header">
                    <div>
                        <h2>Knowledge Articles</h2>
                        <p>Manage support articles available to employees.</p>
                    </div>

                    <button
                        className="add-article-btn"
                        onClick={() => setShowAddForm(true)}
                    >
                        + Add New Article
                    </button>
                </div>

                <div className="knowledge-search">
                    <input
                        type="text"
                        placeholder="Search articles by title, category or officer..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="knowledge-filter">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="SAP Support">SAP Support</option>
                        <option value="Network">Network</option>
                        <option value="Email Support">Email Support</option>
                        <option value="Hardware">Hardware</option>
                    </select>
                </div>

                {showAddForm && (
                    <div className="admin-kb-form">
                        <h3>Add New Knowledge Article</h3>

                        <div className="admin-kb-form-group">
                            <label>Article Title</label>
                            <input
                                type="text"
                                placeholder="Enter article title"
                                value={newArticle.title}
                                onChange={(e) =>
                                    setNewArticle({ ...newArticle, title: e.target.value })
                                }
                            />
                        </div>

                        <div className="admin-kb-form-group">
                            <label>Category</label>
                            <select
                                value={newArticle.category}
                                onChange={(e) =>
                                    setNewArticle({ ...newArticle, category: e.target.value })
                                }
                            >
                                <option value="">Select Category</option>
                                <option value="SAP Support">SAP Support</option>
                                <option value="Email Support">Email Support</option>
                                <option value="Hardware">Hardware</option>
                                <option value="Software">Software</option>
                                <option value="Others">Others</option>
                            </select>
                        </div>

                        <div className="admin-kb-form-group">
                            <label>Designated Officer</label>
                            <select
                                value={newArticle.officer}
                                onChange={(e) =>
                                    setNewArticle({ ...newArticle, officer: e.target.value })
                                }
                            >
                                <option value="">Select Designated Officer</option>
                                <option value="Officer 1">Officer 1</option>
                                <option value="Officer 2">Officer 2</option>
                                <option value="Officer 3">Officer 3</option>
                            </select>
                        </div>

                        <div className="admin-kb-form-group">
                            <label>Status</label>
                            <select
                                value={newArticle.status}
                                onChange={(e) =>
                                    setNewArticle({ ...newArticle, status: e.target.value })
                                }
                            >
                                <option value="Draft">Draft</option>
                                <option value="Published">Published</option>
                            </select>
                        </div>

                        <div className="admin-kb-form-actions">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowAddForm(false);
                                    setIsEditing(false);
                                    setEditingArticleId(null);
                                    setNewArticle({
                                        title: '',
                                        category: '',
                                        officer: '',
                                        status: 'Draft'
                                    });
                                }}
                            >
                                Cancel
                            </button>
                            <button type="button" onClick={handleSaveArticle}>
                                {isEditing ? 'Save Changes' : 'Save Article'}
                            </button>
                        </div>
                    </div>
                )}

                <div className="admin-kb-table-container">

                    <table className="admin-kb-table">

                        <thead>
                            <tr>
                                <th>Article Title</th>
                                <th>Category</th>
                                <th>Designated Officer</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredArticles.map((article) => (
                                <tr key={article.id}>
                                    <td>{article.title}</td>
                                    <td>{article.category}</td>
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
                                                cursor: article.status === 'Published' ? 'pointer' : 'default'
                                            }}
                                        >
                                            {article.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="kb-edit-btn"
                                            onClick={() => handleEditArticle(article)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="kb-delete-btn"
                                            onClick={() => handleDeleteArticle(article.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

            </div>

            {selectedArticle && (
                <div className="kb-modal-overlay">
                    <div className="kb-published-modal">

                        <h2>Publication Details</h2>

                        <p>
                            <strong>Article:</strong> {selectedArticle.title}
                        </p>

                        <p>
                            <strong>Category:</strong> {selectedArticle.category}
                        </p>

                        <p>
                            <strong>Designated Officer:</strong> {selectedArticle.officer}
                        </p>

                        <p>
                            <strong>Published On:</strong>
                            {' '}
                            {selectedArticle.publishedAt
                                ? new Date(selectedArticle.publishedAt).toLocaleString('en-IN')
                                : 'Not published'}
                        </p>

                        <p>
                            <strong>Last Updated On:</strong>
                            {' '}
                            {selectedArticle.updatedAt
                                ? new Date(selectedArticle.updatedAt).toLocaleString('en-IN')
                                : 'Not updated yet'}
                        </p>

                        <button
                            onClick={() => setSelectedArticle(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default AdminKnowledgeBase;