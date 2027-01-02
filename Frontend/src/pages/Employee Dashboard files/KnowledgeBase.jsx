
import './KnowledgeBase.css';
import { useState, useEffect } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function KnowledgeBase() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [knowledgeArticles, setKnowledgeArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get('/knowledge-base');

                setKnowledgeArticles(response.data.articles || []);
            } catch (error) {
                console.error('Error fetching knowledge articles:', error);
                setError('Unable to load Knowledge Base articles.');
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    const filteredArticles = knowledgeArticles.filter((article) => {
        const matchesSearch =
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.content.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === '' ||
            article.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const categories = [
        ...new Set(knowledgeArticles.map((article) => article.category))
    ];

    const getCategoryLabel = (category) => {
        const categoryKeys = {
            Hardware: 'common.hardware',
            Software: 'common.software',
            Network: 'employee.network',
            'Email & Communication': 'employee.emailCommunication',
            'Access & Security': 'employee.accessSecurity',
            'General IT Support': 'employee.generalITSupport'
        };

        return t(categoryKeys[category] || category);
    };

    return (
        <div className="knowledge-base-page">

            {loading && <p>Loading Knowledge Base articles...</p>}

            {error && <p className="knowledge-error">{error}</p>}

            <div className="knowledge-base-heading">
                <h1>{t('employee.knowledgeBase')}</h1>
                <p>{t('employee.knowledgeBaseSubtitle')}</p>
            </div>

            <div className="knowledge-search">
                <input
                    type="text"
                    placeholder={t('employee.searchKnowledgeBase')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="knowledge-categories">

                {categories.map((category) => (
                    <div
                        className={`knowledge-category-card ${selectedCategory === category ? 'selected' : ''
                            }`}
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                    >
                        <h3>{getCategoryLabel(category)}</h3>

                        <p>
                            {(() => {
                                const count = knowledgeArticles.filter(
                                    (article) => article.category === category
                                ).length;

                                return `${count} ${count === 1 ? 'article' : 'articles'} available`;
                            })()}
                        </p>
                    </div>
                ))}

            </div>

            <div className="knowledge-articles">

                <h2>{t('employee.popularArticles')}</h2>

                <button
                    className="clear-category-btn"
                    onClick={() => setSelectedCategory('')}
                >
                    {t('employee.viewAllArticles')}
                </button>

                <div className="knowledge-articles-grid">

                    {!loading && !error && (
                        filteredArticles.length > 0 ? (
                        filteredArticles.map((article) => (
                            <div
                                className="knowledge-article-card"
                                key={article.articleCode}
                                onClick={() =>
                                    navigate(`/knowledge-base/${article.articleCode}`)
                                }
                            >
                                <span>
                                    {getCategoryLabel(article.category)}
                                </span>

                                <h3>
                                    {t(`employee.articles.${article.articleCode}.title`, {
                                        defaultValue: article.title
                                    })}
                                </h3>

                                <p>
                                    {t(`employee.articles.${article.articleCode}.description`, {
                                        defaultValue: article.description
                                    })}
                                </p>
                            </div>
                        ))
                        ) : (
                            <p>{t('employee.noArticlesFound')}</p>
                        )
                    )}

                </div>

            </div>

        </div>
    );
}

export default KnowledgeBase;
