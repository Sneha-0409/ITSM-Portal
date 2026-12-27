
import { useMemo } from 'react';
import {
    User, Mail, Building2, Briefcase, ShieldCheck,
    CheckCircle, Clock, Ticket, Activity
} from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import { useTranslation } from 'react-i18next';
import './EngineerProfile.css';

const CURRENT_ENGINEER_NAME = 'Amit Verma';

function EngineerProfile() {
    const { t } = useTranslation();
    const { engineers, setEngineers, tickets } = useAdminData();

    const engineer = engineers.find(
        (item) => item.name === CURRENT_ENGINEER_NAME
    );

    const myTickets = useMemo(
        () => tickets.filter(
            (ticket) => ticket.engineer === CURRENT_ENGINEER_NAME
        ),
        [tickets]
    );

    const activeCount = myTickets.filter(
        (ticket) => ['Open', 'In Progress'].includes(ticket.status)
    ).length;

    const resolvedCount = myTickets.filter(
        (ticket) => ['Resolved', 'Closed'].includes(ticket.status)
    ).length;

    const updateAvailability = (newAvailability) => {
        setEngineers((previousEngineers) =>
            previousEngineers.map((item) =>
                item.name === CURRENT_ENGINEER_NAME
                    ? { ...item, availability: newAvailability }
                    : item
            )
        );
    };

    if (!engineer) {
        return (
            <div className="engineer-page">
                <div className="engineer-profile-not-found">
                    <User size={35} />
                    <h2>{t('engineer.profile.notFound')}</h2>
                    <p>
                        {t('engineer.profile.notFoundDescription')}
                    </p>
                </div>
            </div>
        );
    }

    const availability = engineer.availability || 'Available';

    return (
        <div className="engineer-page">
            <div className="engineer-page-heading">
                <div>
                    <p className="engineer-eyebrow">
                        {t('engineer.profile.eyebrow')}
                    </p>
                    <h1>{t('engineer.profile.title')}</h1>
                    <p>{t('engineer.profile.description')}</p>
                </div>
            </div>

            <section className="engineer-profile-card">
                <div className="engineer-profile-banner">
                    <div className="engineer-profile-avatar">
                        <User size={34} />
                    </div>
                    <div>
                        <h2>{engineer.name}</h2>
                        <p>{t('engineer.profile.role')}</p>
                        <span className="engineer-profile-id">
                            {engineer.id}
                        </span>
                    </div>
                </div>

                <div className="engineer-profile-content">
                    <div className="engineer-profile-section-title">
                        <h3>
                            {t('engineer.profile.personalProfessionalInfo')}
                        </h3>
                        <ShieldCheck size={19} />
                    </div>

                    <div className="engineer-profile-info-grid">
                        <div className="engineer-profile-info-item">
                            <User size={18} />
                            <div>
                                <span>{t('engineer.profile.fullName')}</span>
                                <strong>{engineer.name || '—'}</strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Briefcase size={18} />
                            <div>
                                <span>{t('engineer.profile.employeeId')}</span>
                                <strong>{engineer.eid || '—'}</strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Mail size={18} />
                            <div>
                                <span>{t('engineer.profile.email')}</span>
                                <strong>
                                    {engineer.email || t('engineer.profile.notProvided')}
                                </strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Building2 size={18} />
                            <div>
                                <span>{t('engineer.profile.department')}</span>
                                <strong>
                                    {engineer.department || t('engineer.profile.notSpecified')}
                                </strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <Briefcase size={18} />
                            <div>
                                <span>{t('engineer.profile.specialization')}</span>
                                <strong>
                                    {engineer.specialization || t('engineer.profile.notSpecified')}
                                </strong>
                            </div>
                        </div>

                        <div className="engineer-profile-info-item">
                            <ShieldCheck size={18} />
                            <div>
                                <span>{t('engineer.profile.systemRole')}</span>
                                <strong>{t('engineer.profile.role')}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="engineer-profile-lower-grid">
                <section className="engineer-profile-card engineer-availability-card">
                    <div className="engineer-profile-section-title">
                        <h3>{t('engineer.profile.availabilityStatus')}</h3>
                        <Activity size={19} />
                    </div>

                    <div className="engineer-availability-current">
                        <span
                            className={`engineer-availability-dot ${availability.toLowerCase().replace(/\s+/g, '-')}`}
                        />
                        <div>
                            <strong>
                                {t(`engineer.profile.availability.${availability}`)}
                            </strong>
                            <p>
                                {t('engineer.profile.currentAvailabilityDescription')}
                            </p>
                        </div>
                    </div>

                    <label htmlFor="engineer-availability">
                        {t('engineer.profile.updateAvailability')}
                    </label>

                    <select
                        id="engineer-availability"
                        value={availability}
                        onChange={(event) => updateAvailability(event.target.value)}
                    >
                        <option value="Available">
                            {t('engineer.profile.availability.Available')}
                        </option>
                        <option value="Busy">
                            {t('engineer.profile.availability.Busy')}
                        </option>
                        <option value="On Leave">
                            {t('engineer.profile.availability.On Leave')}
                        </option>
                    </select>

                    <p className="engineer-profile-note">
                        {t('engineer.profile.availabilityNote')}
                    </p>
                </section>

                <section className="engineer-profile-card engineer-work-summary">
                    <div className="engineer-profile-section-title">
                        <h3>{t('engineer.profile.workSummary')}</h3>
                        <Ticket size={19} />
                    </div>

                    <div className="engineer-summary-row">
                        <span>
                            <Ticket size={16} />
                            {t('engineer.profile.totalAssigned')}
                        </span>
                        <strong>{myTickets.length}</strong>
                    </div>

                    <div className="engineer-summary-row">
                        <span>
                            <Clock size={16} />
                            {t('engineer.profile.activeTickets')}
                        </span>
                        <strong>{activeCount}</strong>
                    </div>

                    <div className="engineer-summary-row">
                        <span>
                            <CheckCircle size={16} />
                            {t('engineer.profile.resolvedClosed')}
                        </span>
                        <strong>{resolvedCount}</strong>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default EngineerProfile;
