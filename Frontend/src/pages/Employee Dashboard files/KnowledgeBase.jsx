
import './KnowledgeBase.css';
import { useState } from 'react';
import { knowledgeArticles } from '../../data/knowledgeArticles.js';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function KnowledgeBase() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const navigate = useNavigate();
    const { t } = useTranslation();

    const filteredArticles = knowledgeArticles.filter((article) => {
        const matchesSearch =
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === '' ||
            article.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const categories = [
        {
            name: 'Hardware',
            description: 'hardwareDescription'
        },
        {
            name: 'Software',
            description: 'softwareDescription'
        },
        {
            name: 'Network',
            description: 'networkDescription'
        },
        {
            name: 'Email & Communication',
            description: 'emailDescription'
        },
        {
            name: 'Access & Security',
            description: 'securityDescription'
        },
        {
            name: 'General IT Support',
            description: 'generalSupportDescription'
        }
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
                        className="knowledge-category-card"
                        key={category.name}
                        onClick={() => setSelectedCategory(category.name)}
                    >
                        <h3>{getCategoryLabel(category.name)}</h3>
                        <p>{t(`employee.${category.description}`)}</p>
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

                    {filteredArticles.length > 0 ? (
                        filteredArticles.map((article) => (
                            <div
                                className="knowledge-article-card"
                                key={article.id}
                                onClick={() =>
                                    navigate(`/knowledge-base/${article.id}`)
                                }
                            >
                                <span>
                                    {getCategoryLabel(article.category)}
                                </span>

                                <h3>
                                    {t(`employee.articles.${article.id}.title`, {
                                        defaultValue: article.title
                                    })}
                                </h3>

                                <p>
                                    {t(`employee.articles.${article.id}.description`, {
                                        defaultValue: article.description
                                    })}
                                </p>
                            </div>
                        ))
                    ) : (
                        <p>{t('employee.noArticlesFound')}</p>
                    )}

                </div>

            </div>

        </div>
    );
}

export default KnowledgeBase;
