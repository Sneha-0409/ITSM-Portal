
import './Announcements.css';
import { announcements } from '../../data/announcements.js';
import { useTranslation } from 'react-i18next';

function Announcements() {
    const { t } = useTranslation();

    const getPriorityLabel = (priority) => {
        const keys = {
            Important: 'common.important',
            Normal: 'common.normal'
        };

        return t(keys[priority] || priority);
    };

    const getCategoryLabel = (category) => {
        const keys = {
            General: 'employee.general',
            Maintenance: 'employee.maintenance',
            Security: 'employee.security',
            Software: 'common.software',
            Hardware: 'common.hardware'
        };

        return t(keys[category] || category);
    };

    return (
        <div className="announcements-page">

            <div className="announcements-heading">
                <h1>{t('employee.announcements')}</h1>
                <p>{t('employee.announcementsSubtitle')}</p>
            </div>

            <div className="announcements-list">

                {announcements.map((announcement) => (
                    <div
                        className="announcement-card"
                        key={announcement.id}
                    >

                        <div className="announcement-card-header">

                            <span className="announcement-category">
                                {getCategoryLabel(announcement.category)}
                            </span>

                            <span
                                className={`announcement-priority ${announcement.priority.toLowerCase()}`}
                            >
                                {getPriorityLabel(announcement.priority)}
                            </span>

                        </div>

                        <h2>
                            {t(`employee.announcementItems.${announcement.id}.title`, {
                                defaultValue: announcement.title
                            })}
                        </h2>

                        <p>
                            {t(`employee.announcementItems.${announcement.id}.description`, {
                                defaultValue: announcement.description
                            })}
                        </p>

                        <div className="announcement-date">
                            {t('employee.published')}: {announcement.date}
                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Announcements;
