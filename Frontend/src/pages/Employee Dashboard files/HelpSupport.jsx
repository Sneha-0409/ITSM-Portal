
import './HelpSupport.css';
import { useTranslation } from 'react-i18next';

function HelpSupport() {
    const { t } = useTranslation();

    return (
        <div className="help-support-page">

            <div className="help-support-heading">
                <h1>{t('employee.helpSupport')}</h1>
                <p>{t('employee.helpSupportSubtitle')}</p>
            </div>

            <div className="support-contact-section">
                <h2>{t('employee.contactITSupport')}</h2>
                <p>{t('employee.contactITSupportDescription')}</p>

                <div className="support-contact-cards">

                    <div className="support-contact-card">
                        <h3>{t('employee.phoneSupport')}</h3>
                        <p>0120-1234567</p>
                        <span>{t('employee.phoneSupportDescription')}</span>
                    </div>

                    <div className="support-contact-card">
                        <h3>{t('employee.emailSupport')}</h3>
                        <p>itsupport@ncl.co.in</p>
                        <span>{t('employee.emailSupportDescription')}</span>
                    </div>

                </div>
            </div>

            <div className="ticket-guide-section">
                <h2>{t('employee.howToRaiseTicket')}</h2>
                <p>{t('employee.ticketGuideSubtitle')}</p>

                <div className="ticket-guide-steps">

                    {[1, 2, 3, 4].map((step) => (
                        <div className="ticket-guide-card" key={step}>
                            <span className="step-number">
                                {String(step).padStart(2, '0')}
                            </span>
                            <h3>{t(`employee.ticketGuide.step${step}.title`)}</h3>
                            <p>{t(`employee.ticketGuide.step${step}.description`)}</p>
                        </div>
                    ))}

                </div>
            </div>

            <div className="faq-section">
                <h2>{t('employee.frequentlyAskedQuestions')}</h2>
                <p>{t('employee.faqSubtitle')}</p>

                <div className="faq-list">

                    {[1, 2, 3, 4].map((faq) => (
                        <div className="faq-card" key={faq}>
                            <h3>
                                {faq}. {t(`employee.faq.${faq}.question`)}
                            </h3>
                            <p>{t(`employee.faq.${faq}.answer`)}</p>
                        </div>
                    ))}

                </div>
            </div>

            <div className="further-help-section">
                <h2>{t('employee.gettingFurtherHelp')}</h2>
                <p>{t('employee.furtherHelpSubtitle')}</p>

                <div className="further-help-card">

                    {[1, 2, 3].map((step) => (
                        <div className="help-step" key={step}>
                            <span>{String(step).padStart(2, '0')}</span>
                            <div>
                                <h3>{t(`employee.furtherHelp.${step}.title`)}</h3>
                                <p>{t(`employee.furtherHelp.${step}.description`)}</p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
}

export default HelpSupport;
