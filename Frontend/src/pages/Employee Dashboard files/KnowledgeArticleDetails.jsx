import { useParams, useNavigate } from 'react-router-dom';
import { knowledgeArticles } from '../../data/knowledgeArticles.js';
import './KnowledgeArticleDetails.css';

function KnowledgeArticleDetails() {

    const { articleId } = useParams();
    const navigate = useNavigate();

    const article = knowledgeArticles.find(
        (item) => item.id === articleId
    );

    if (!article) {
        return (
            <div>
                <h2>Article Not Found</h2>
                <button onClick={() => navigate('/knowledge-base')}>
                    Back to Knowledge Base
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
                Back to Knowledge Base
            </button>

            <div className="article-details-card">

                <span>{article.category}</span>

                <h1>{article.title}</h1>

                <p className="article-description">
                    {article.description}
                </p>

                <div className="article-content">
                    <h2>Solution / Instructions</h2>
                    <p>{article.content}</p>
                </div>

                <div className="article-contact">
                    <h2>Contact the Concerned Officer</h2>

                    <div className="officer-details">
                        <div className="officer-info">
                            <span>Officer Name</span>
                            <p>{article.officer}</p>
                        </div>

                        <div className="officer-info">
                            <span>Designation</span>
                            <p>{article.designation}</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default KnowledgeArticleDetails;