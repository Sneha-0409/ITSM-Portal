
import './Announcements.css';
import { announcements } from '../../data/announcements.js';

function Announcements() {
    return (
        <div className="announcements-page">

            <div className="announcements-heading">
                <h1>Announcements</h1>
                <p>
                    Stay updated with the latest IT notifications and important updates.
                </p>
            </div>

            <div className="announcements-list">

                {announcements.map((announcement) => (
                    <div
                        className="announcement-card"
                        key={announcement.id}
                    >

                        <div className="announcement-card-header">
                            <span className="announcement-category">
                                {announcement.category}
                            </span>

                            <span
                                className={`announcement-priority ${announcement.priority.toLowerCase()}`}
                            >
                                {announcement.priority}
                            </span>
                        </div>

                        <h2>{announcement.title}</h2>

                        <p>{announcement.description}</p>

                        <div className="announcement-date">
                            Published: {announcement.date}
                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Announcements;
