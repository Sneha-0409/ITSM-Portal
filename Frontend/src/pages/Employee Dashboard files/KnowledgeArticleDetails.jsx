
import { useParams, useNavigate } from 'react-router-dom';
import { knowledgeArticles } from '../../data/knowledgeArticles.js';
import { useTranslation } from 'react-i18next';
import './KnowledgeArticleDetails.css';

function KnowledgeArticleDetails() {
    const { articleId } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const article = knowledgeArticles.find(
        (item) => item.id === articleId
    );

    const categoryKeys = {
        Hardware: 'common.hardware',
        Software: 'common.software',
        Others: 'common.others',
        Network: 'employee.network',
        'Email & Communication': 'employee.emailCommunication',
        'Access & Security': 'employee.accessSecurity',
        'General IT Support': 'employee.generalITSupport'
    };

    if (!article) {
        return (
            <div className="knowledge-article-details">
                <h2>{t('employee.articleNotFound')}</h2>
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
                    {t(`employee.articles.${article.id}.title`, {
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
                            <p>{article.officer}</p>
                        </div>

                        <div className="officer-info">
                            <span>{t('employee.designation')}</span>
                            <p>
                                {t(`employee.articles.${article.id}.designation`, {
                                    defaultValue: article.designation
                                })}
                            </p>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default KnowledgeArticleDetails;
