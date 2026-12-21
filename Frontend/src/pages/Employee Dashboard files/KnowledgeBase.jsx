import './KnowledgeBase.css';
import { useState } from 'react';
import { knowledgeArticles } from '../../data/knowledgeArticles.js';
import { useNavigate } from 'react-router-dom';

function KnowledgeBase() {

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const navigate = useNavigate();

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

    return (
        <div className="knowledge-base-page">
            <div className="knowledge-base-heading">
                <h1>Knowledge Base</h1>
                <p>
                    Find solutions, guides and helpful resources for common IT issues.
                </p>
            </div>

            {/* Knowledge Base Search */}
            <div className="knowledge-search">
                <input
                    type="text"
                    placeholder="Search for IT guides, solutions and articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Article Categories */}
            <div className="knowledge-categories">

                <div className="knowledge-category-card"
                    onClick={() => setSelectedCategory('Hardware')}
                >
                    <h3>Hardware</h3>
                    <p>Guides related to laptops, desktops, printers and other IT equipment.</p>
                </div>

                <div className="knowledge-category-card"
                    onClick={() => setSelectedCategory('Software')}>
                    <h3>Software</h3>
                    <p>Installation, configuration and troubleshooting of software.</p>
                </div>

                <div className="knowledge-category-card"
                    onClick={() => setSelectedCategory('Network')}>
                    <h3>Network</h3>
                    <p>Network connectivity, internet and VPN-related solutions.</p>
                </div>

                <div className="knowledge-category-card"
                    onClick={() => setSelectedCategory('Email & Communication')}>
                    <h3>Email & Communication</h3>
                    <p>Official email configuration and communication tools.</p>
                </div>

                <div className="knowledge-category-card"
                    onClick={() => setSelectedCategory('Access & Security')}>
                    <h3>Access & Security</h3>
                    <p>Password resets, account access and security guidelines.</p>
                </div>

                <div className="knowledge-category-card"
                    onClick={() => setSelectedCategory('General IT Support')}>
                    <h3>General IT Support</h3>
                    <p>Frequently asked questions and general IT assistance.</p>
                </div>

            </div>

            {/* Knowledge Base Articles */}
            <div className="knowledge-articles">

                <h2>Popular Articles</h2>

                <button
                    className="clear-category-btn"
                    onClick={() => setSelectedCategory('')}
                >
                    View All Articles
                </button>

                <div className="knowledge-articles-grid">
                    {filteredArticles.length > 0 ? (
                        filteredArticles.map((article) => (
                            <div className="knowledge-article-card"
                                key={article.id}
                                onClick={() => navigate(`/knowledge-base/${article.id}`)}
                            >
                                <span>{article.category}</span>
                                <h3>{article.title}</h3>
                                <p>{article.description}</p>
                            </div>
                        ))
                    ) : (
                        <p>No articles found.</p>
                    )}
                </div>

            </div>

        </div>

    );
}

export default KnowledgeBase;