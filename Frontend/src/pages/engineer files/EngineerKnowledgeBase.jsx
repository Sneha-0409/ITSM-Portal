
import { useMemo, useState } from 'react';
import {
    Search, BookOpen, Network, Monitor, KeyRound,
    Printer, X, ArrowRight
} from 'lucide-react';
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

const categories = ['All', 'Network', 'Hardware', 'Software', 'Access Management'];

function EngineerKnowledgeBase() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [selectedArticle, setSelectedArticle] = useState(null);

    const filteredArticles = useMemo(() => {
        return articles.filter((article) => {
            const matchesCategory =
                category === 'All' || article.category === category;

            const text = `${article.title} ${article.summary} ${article.id}`.toLowerCase();
            const matchesSearch = text.includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [search, category]);

    return (
        <div className="engineer-page">
            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">ENGINEER WORKSPACE</p>
                    <h1>Knowledge Base</h1>
                    <p>Find troubleshooting guidance and technical support references.</p>
                </div>
                <div className="engineer-kb-count">
                    <BookOpen size={19} />
                    <strong>{articles.length}</strong>
                    <span>Articles</span>
                </div>
            </div>

            <div className="engineer-kb-search">
                <Search size={19} />
                <input
                    type="text"
                    placeholder="Search articles, topics or keywords..."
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
                        {item}
                    </button>
                ))}
            </div>

            <div className="engineer-kb-results-heading">
                <h2>Technical Articles</h2>
                <span>{filteredArticles.length} article(s)</span>
            </div>

            {filteredArticles.length === 0 ? (
                <div className="engineer-kb-empty">
                    <BookOpen size={35} />
                    <h3>No articles found</h3>
                    <p>Try another keyword or category.</p>
                </div>
            ) : (
                <div className="engineer-articles-grid">
                    {filteredArticles.map((article) => {
                        const Icon = article.icon;

                        return (
                            <article className="engineer-article-card" key={article.id}>
                                <div className="engineer-article-top">
                                    <div className="engineer-article-icon">
                                        <Icon size={22} />
                                    </div>
                                    <span>{article.id}</span>
                                </div>

                                <span className="engineer-article-category">
                                    {article.category}
                                </span>

                                <h3>{article.title}</h3>
                                <p>{article.summary}</p>

                                <button onClick={() => setSelectedArticle(article)}>
                                    Read article <ArrowRight size={15} />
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
                                <p>{selectedArticle.id} · {selectedArticle.category}</p>
                                <h2>{selectedArticle.title}</h2>
                            </div>
                            <button
                                className="engineer-modal-close"
                                onClick={() => setSelectedArticle(null)}
                                aria-label="Close article"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="engineer-modal-body">
                            <p className="engineer-kb-summary">{selectedArticle.summary}</p>

                            <h3>Recommended Troubleshooting Steps</h3>
                            <ol className="engineer-kb-steps">
                                {selectedArticle.steps.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>

                            <div className="engineer-kb-contact">
                                <strong>Designated NCL contact</strong>
                                <p>{selectedArticle.officer}</p>
                                <small>
                                    Placeholder contact. Confirm the responsible NCL officer
                                    before using this information operationally.
                                </small>
                            </div>
                        </div>

                        <div className="engineer-modal-footer">
                            <button
                                className="engineer-kb-close-button"
                                onClick={() => setSelectedArticle(null)}
                            >
                                Close article
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default EngineerKnowledgeBase;
