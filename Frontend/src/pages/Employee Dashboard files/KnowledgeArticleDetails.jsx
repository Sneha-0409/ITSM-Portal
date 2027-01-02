
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../../services/api';
import { useTranslation } from 'react-i18next';
import './KnowledgeArticleDetails.css';

function KnowledgeArticleDetails() {
    const { articleId } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await api.get(
                    `/knowledge-base/${articleId}`
                );

                setArticle(response.data.article);
            } catch (error) {
                console.error('Error fetching knowledge article:', error);
                setError('Unable to load this article.');
            } finally {
                setLoading(false);
            }
        };

        fetchArticle();
    }, [articleId]);

    const categoryKeys = {
        Hardware: 'common.hardware',
        Software: 'common.software',
        Others: 'common.others',
        Network: 'employee.network',
        'Email & Communication': 'employee.emailCommunication',
        'Access & Security': 'employee.accessSecurity',
        'General IT Support': 'employee.generalITSupport'
    };

    if (loading) {
        return (
            <div className="knowledge-article-details">
                <p>Loading article...</p>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="knowledge-article-details">
                <h2>
                    {error || t('employee.articleNotFound')}
                </h2>

                <button onClick={() => navigate('/knowledge-base')}>
                    {t('employee.backToKnowledgeBase')}
                </button>
            </div>
        );
    }

    return (
        <div className="knowledge-article-details">

            <button
                className="back-knowledge-btn"
                onClick={() => navigate('/knowledge-base')}
            >
                {t('employee.backToKnowledgeBase')}
            </button>

            <div className="article-details-card">

                <span>
                    {t(categoryKeys[article.category] || article.category)}
                </span>

                <h1>
                    {t(`employee.articles.${article.articleCode}.title`, {
                        defaultValue: article.title
                    })}
                </h1>

                <p className="article-description">
                    {t(`employee.articles.${article.id}.description`, {
                        defaultValue: article.description
                    })}
                </p>

                <div className="article-content">
                    <h2>{t('employee.solutionInstructions')}</h2>
                    <p>
                        {t(`employee.articles.${article.id}.content`, {
                            defaultValue: article.content
                        })}
                    </p>
                </div>

                <div className="article-contact">
                    <h2>{t('employee.contactConcernedOfficer')}</h2>

                    <div className="officer-details">

                        <div className="officer-info">
                            <span>{t('employee.officerName')}</span>
                            <p>{article.designatedOfficer || 'Not specified'}</p>
                        </div>

                        <div className="officer-info">
                            <span>{t('employee.designation')}</span>
                            <p>
                                {t(`employee.articles.${article.id}.designation`, {
                                    defaultValue: article.designation
                                })}
                            </p>
                        </div>

                        <div className="officer-info">
                            <span>Contact Number</span>
                            <p>
                                {article.officerContact || 'Not provided'}
                            </p>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default KnowledgeArticleDetails;
