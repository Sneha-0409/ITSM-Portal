
import { useMemo, useState } from 'react';
import {
    Search, BookOpen, Network, Monitor, KeyRound,
    Printer, X, ArrowRight
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './EngineerKnowledgeBase.css';

const articles = [
    {
        id: 'KB-001',
        title: 'Network Connectivity Troubleshooting',
        category: 'Network',
        icon: Network,
        summary: 'Basic checks for network connectivity issues.',
        officer: 'Officer 1 (placeholder)',
        steps: [
            'Check whether the network cable is securely connected.',
            'Verify that the network adapter is enabled.',
            'Check whether other users in the same area are experiencing the issue.',
            'Record the error message and affected system details.',
            'Escalate persistent connectivity issues to the designated network team.'
        ]
    },
    {
        id: 'KB-002',
        title: 'Printer Troubleshooting',
        category: 'Hardware',
        icon: Printer,
        summary: 'Initial checks for printer and printing problems.',
        officer: 'Officer 2 (placeholder)',
        steps: [
            'Verify that the printer is powered on.',
            'Check paper availability and printer error indicators.',
            'Verify the printer connection.',
            'Check whether the correct printer is selected.',
            'Escalate hardware faults to the designated support team.'
        ]
    },
    {
        id: 'KB-003',
        title: 'Software Not Responding',
        category: 'Software',
        icon: Monitor,
        summary: 'Initial diagnosis for unresponsive applications.',
        officer: 'Officer 2 (placeholder)',
        steps: [
            'Record the application name and version.',
            'Note the exact error message, if available.',
            'Check whether the issue affects one user or multiple users.',
            'Follow the approved application restart procedure.',
            'Escalate recurring failures with the collected diagnostic details.'
        ]
    },
    {
        id: 'KB-004',
        title: 'Password and Account Access',
        category: 'Access Management',
        icon: KeyRound,
        summary: 'Guidance for account access and authentication issues.',
        officer: 'Officer 3 (placeholder)',
        steps: [
            'Confirm the employee ID and affected application.',
            'Record the exact authentication error.',
            'Check whether the account is locked, if authorized to do so.',
            'Follow the organization-approved password reset process.',
            'Never ask users to share their passwords.'
        ]
    }
];

const categories = [
    'All',
    'Network',
    'Hardware',
    'Software',
    'Access Management'
];

function EngineerKnowledgeBase() {
    const { t } = useTranslation();

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [selectedArticle, setSelectedArticle] = useState(null);

    const filteredArticles = useMemo(() => {
        return articles.filter((article) => {
            const matchesCategory =
                category === 'All' || article.category === category;

            const translatedTitle = t(
                `engineer.knowledgeBase.articleData.${article.id}.title`
            );

            const translatedSummary = t(
                `engineer.knowledgeBase.articleData.${article.id}.summary`
            );

            const text = `${translatedTitle} ${translatedSummary} ${article.id}`.toLowerCase();

            const matchesSearch = text.includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [search, category, t]);

    return (
        <div className="engineer-page">
            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">
                        {t('engineer.knowledgeBase.eyebrow')}
                    </p>
                    <h1>{t('engineer.knowledgeBase.title')}</h1>
                    <p>{t('engineer.knowledgeBase.description')}</p>
                </div>

                <div className="engineer-kb-count">
                    <BookOpen size={19} />
                    <strong>{articles.length}</strong>
                    <span>{t('engineer.knowledgeBase.articles')}</span>
                </div>
            </div>

            <div className="engineer-kb-search">
                <Search size={19} />
                <input
                    type="text"
                    placeholder={t('engineer.knowledgeBase.searchPlaceholder')}
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            <div className="engineer-kb-categories">
                {categories.map((item) => (
                    <button
                        key={item}
                        className={category === item ? 'active' : ''}
                        onClick={() => setCategory(item)}
                    >
                        {t(`engineer.knowledgeBase.categories.${item}`)}
                    </button>
                ))}
            </div>

            <div className="engineer-kb-results-heading">
                <h2>{t('engineer.knowledgeBase.technicalArticles')}</h2>
                <span>
                    {t('engineer.knowledgeBase.articleCount', {
                        count: filteredArticles.length
                    })}
                </span>
            </div>

            {filteredArticles.length === 0 ? (
                <div className="engineer-kb-empty">
                    <BookOpen size={35} />
                    <h3>{t('engineer.knowledgeBase.noArticles')}</h3>
                    <p>{t('engineer.knowledgeBase.noArticlesHint')}</p>
                </div>
            ) : (
                <div className="engineer-articles-grid">
                    {filteredArticles.map((article) => {
                        const Icon = article.icon;

                        return (
                            <article
                                className="engineer-article-card"
                                key={article.id}
                            >
                                <div className="engineer-article-top">
                                    <div className="engineer-article-icon">
                                        <Icon size={22} />
                                    </div>
                                    <span>{article.id}</span>
                                </div>

                                <span className="engineer-article-category">
                                    {t(`engineer.knowledgeBase.categories.${article.category}`)}
                                </span>

                                <h3>
                                    {t(`engineer.knowledgeBase.articleData.${article.id}.title`)}
                                </h3>
                                <p>
                                    {t(`engineer.knowledgeBase.articleData.${article.id}.summary`)}
                                </p>

                                <button onClick={() => setSelectedArticle(article)}>
                                    {t('engineer.knowledgeBase.readArticle')}
                                    <ArrowRight size={15} />
                                </button>
                            </article>
                        );
                    })}
                </div>
            )}

            {selectedArticle && (
                <div
                    className="engineer-modal-overlay"
                    onClick={() => setSelectedArticle(null)}
                >
                    <div
                        className="engineer-modal engineer-kb-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="engineer-modal-header">
                            <div>
                                <p>
                                    {selectedArticle.id} · {t(`engineer.knowledgeBase.categories.${selectedArticle.category}`)}
                                </p>
                                <h2>
                                    {t(`engineer.knowledgeBase.articleData.${selectedArticle.id}.title`)}
                                </h2>
                            </div>

                            <button
                                className="engineer-modal-close"
                                onClick={() => setSelectedArticle(null)}
                                aria-label={t('engineer.knowledgeBase.closeArticle')}
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="engineer-modal-body">
                            <p className="engineer-kb-summary">
                                {t(`engineer.knowledgeBase.articleData.${selectedArticle.id}.summary`)}
                            </p>

                            <h3>
                                {t('engineer.knowledgeBase.troubleshootingSteps')}
                            </h3>

                            <ol className="engineer-kb-steps">
                                {selectedArticle.steps.map((step, index) => (
                                    <li key={index}>
                                        {t(`engineer.knowledgeBase.articleData.${selectedArticle.id}.steps.${index}`)}
                                    </li>
                                ))}
                            </ol>

                            <div className="engineer-kb-contact">
                                <strong>
                                    {t('engineer.knowledgeBase.designatedContact')}
                                </strong>
                                <p>{selectedArticle.officer}</p>
                                <small>
                                    {t('engineer.knowledgeBase.contactDisclaimer')}
                                </small>
                            </div>
                        </div>

                        <div className="engineer-modal-footer">
                            <button
                                className="engineer-kb-close-button"
                                onClick={() => setSelectedArticle(null)}
                            >
                                {t('engineer.knowledgeBase.closeArticle')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default EngineerKnowledgeBase;
