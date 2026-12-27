
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Search, History, UserCheck } from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import './EngineerHistory.css';

const CURRENT_ENGINEER_NAME = 'Amit Verma';

function EngineerHistory() {
    const { t, i18n } = useTranslation();

    const { assignmentHistory = [] } = useAdminData();

    const [search, setSearch] = useState('');
    const [actionFilter, setActionFilter] = useState('All');

    const myHistory = useMemo(() => {
        return assignmentHistory.filter((entry) => {
            const belongsToEngineer =
                entry.engineerName === CURRENT_ENGINEER_NAME ||
                entry.engineer === CURRENT_ENGINEER_NAME ||
                entry.previousEngineer === CURRENT_ENGINEER_NAME ||
                entry.newEngineer === CURRENT_ENGINEER_NAME;

            return belongsToEngineer;
        });
    }, [assignmentHistory]);

    const filteredHistory = myHistory.filter((entry) => {
        const ticketId = entry.ticketId || entry.ticketID || '';
        const subject = entry.ticketSubject || entry.subject || '';
        const action = entry.action || entry.status || '';

        const matchesSearch =
            ticketId.toLowerCase().includes(search.toLowerCase()) ||
            subject.toLowerCase().includes(search.toLowerCase());

        const matchesAction =
            actionFilter === 'All' ||
            action.toLowerCase() === actionFilter.toLowerCase();

        return matchesSearch && matchesAction;
    });

    const formatDate = (dateValue) => {
        if (!dateValue) {
            return t('engineer.history.historicalDateUnavailable');
        }

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) return dateValue;

        return date.toLocaleString(
            i18n.language?.startsWith('hi') ? 'hi-IN' : 'en-IN',
            {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }
        );
    };

    const getActionLabel = (entry) => {
        const action = entry.action || entry.status || 'Assignment updated';

        const actionKey = action.toLowerCase();

        const translatedActions = {
            current: 'current',
            reassigned: 'reassigned',
            unassigned: 'unassigned',
            'assignment updated': 'assignmentUpdated'
        };

        const key = translatedActions[actionKey];

        return key
            ? t(`engineer.history.actions.${key}`)
            : action;
    };

    return (
        <div className="engineer-page">

            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">
                        {t('engineer.history.workspace')}
                    </p>

                    <h1>{t('engineer.history.title')}</h1>

                    <p>{t('engineer.history.subtitle')}</p>
                </div>

                <div className="engineer-heading-count">
                    <History size={18} />
                    <strong>{myHistory.length}</strong>
                    <span>{t('engineer.history.records')}</span>
                </div>
            </div>

            <div className="engineer-history-info">
                <Clock size={19} />

                <p>
                    {t('engineer.history.info')}
                </p>
            </div>

            <div className="engineer-history-filters">

                <div className="engineer-search-box">
                    <Search size={17} />

                    <input
                        type="text"
                        placeholder={t('engineer.history.searchPlaceholder')}
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <select
                    value={actionFilter}
                    onChange={(event) => setActionFilter(event.target.value)}
                >
                    <option value="All">
                        {t('engineer.history.allActivities')}
                    </option>

                    <option value="Current">
                        {t('engineer.history.actions.current')}
                    </option>

                    <option value="Reassigned">
                        {t('engineer.history.actions.reassigned')}
                    </option>

                    <option value="Unassigned">
                        {t('engineer.history.actions.unassigned')}
                    </option>
                </select>

            </div>

            <div className="engineer-history-panel">

                <div className="engineer-history-panel-heading">
                    <div>
                        <h2>{t('engineer.history.assignmentActivity')}</h2>
                        <p>{t('engineer.history.assignmentDescription')}</p>
                    </div>

                    <span>
                        {t('engineer.history.resultCount', {
                            count: filteredHistory.length
                        })}
                    </span>
                </div>

                {filteredHistory.length === 0 ? (
                    <div className="engineer-history-empty">
                        <UserCheck size={34} />

                        <h3>{t('engineer.history.noRecords')}</h3>

                        <p>
                            {t('engineer.history.noRecordsDescription')}
                        </p>
                    </div>
                ) : (
                    <div className="engineer-history-table-wrap">
                        <table className="engineer-history-table">

                            <thead>
                                <tr>
                                    <th>{t('engineer.history.ticketId')}</th>
                                    <th>{t('engineer.history.ticketSubject')}</th>
                                    <th>{t('engineer.history.activity')}</th>
                                    <th>{t('engineer.history.assignmentDate')}</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredHistory.map((entry, index) => (
                                    <tr
                                        key={
                                            entry.id ||
                                            `${entry.ticketId || 'ticket'}-${index}`
                                        }
                                    >
                                        <td className="engineer-history-ticket-id">
                                            {entry.ticketId || entry.ticketID || '—'}
                                        </td>

                                        <td>
                                            {entry.ticketSubject || entry.subject || '—'}
                                        </td>

                                        <td>
                                            <span
                                                className={`engineer-history-action ${(entry.action || entry.status || 'Assignment updated').toLowerCase()
                                                    }`}
                                            >
                                                {getActionLabel(entry)}
                                            </span>
                                        </td>

                                        <td>
                                            {formatDate(
                                                entry.assignedAt ||
                                                entry.date ||
                                                entry.timestamp
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                )}

            </div>

        </div>
    );
}

export default EngineerHistory;
