import { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import './AdminSettings.css';

function AdminSettings() {
    const { t } = useTranslation();

    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState('');

    const [portalSettings, setPortalSettings] = useState({
        supportEmail: 'itsupport@ncl.co.in',
        supportPhone: '0120-1234567'
    });

    const [notificationSettings, setNotificationSettings] = useState({
        emailNotifications: true,
        inAppNotifications: true,
        newTicketNotifications: true,
        ticketStatusNotifications: true,
        slaBreachNotifications: true
    });

    const [securitySettings, setSecuritySettings] = useState({
        sessionTimeout: '30',
        maxLoginAttempts: '5'
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const token = localStorage.getItem('authToken');

                const response = await axios.get(
                    'http://localhost:3000/api/settings',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const settings = response.data.settings;

                setPortalSettings({
                    supportEmail: settings.supportEmail,
                    supportPhone: settings.supportPhone
                });

                setNotificationSettings({
                    emailNotifications: settings.emailNotifications,
                    inAppNotifications: settings.inAppNotifications,
                    newTicketNotifications: settings.newTicketNotifications,
                    ticketStatusNotifications: settings.ticketStatusNotifications,
                    slaBreachNotifications: settings.slaBreachNotifications
                });

                setSecuritySettings({
                    sessionTimeout: String(settings.sessionTimeout),
                    maxLoginAttempts: String(settings.maxLoginAttempts)
                });

            } catch (error) {
                console.error('Fetch settings error:', error);
                setFetchError('Failed to load portal settings.');
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const saveSettings = async (successMessage) => {
        try {
            const token = localStorage.getItem('authToken');

            const response = await axios.put(
                'http://localhost:3000/api/settings',
                {
                    ...portalSettings,
                    ...notificationSettings,
                    ...securitySettings
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                window.dispatchEvent(new Event('supportContactUpdated'));
                alert(successMessage);
            }

        } catch (error) {
            console.error('Save settings error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to save settings. Please try again.'
            );
        }
    };

    return (
        <div className="admin-settings-page">

            <div className="admin-settings-header">
                <div>
                    <h1>{t('admin.settingsPage.title')}</h1>
                    <p>
                        {t('admin.settingsPage.subtitle')}
                    </p>
                </div>
            </div>

            {/* General Settings */}
            <div className="settings-section">

                <div className="settings-section-header">
                    <h2>{t('admin.settingsPage.generalSettings')}</h2>
                    <p>{t('admin.settingsPage.generalDescription')}</p>
                </div>

                <div className="settings-form">

                    <div className="settings-field">
                        <label>{t('admin.settingsPage.supportEmail')}</label>

                        <input
                            type="email"
                            value={portalSettings.supportEmail}
                            onChange={(e) =>
                                setPortalSettings({
                                    ...portalSettings,
                                    supportEmail: e.target.value
                                })
                            }
                        />
                    </div>

                    <div className="settings-field">
                        <label>{t('admin.settingsPage.supportPhone')}</label>

                        <input
                            type="text"
                            value={portalSettings.supportPhone}
                            onChange={(e) =>
                                setPortalSettings({
                                    ...portalSettings,
                                    supportPhone: e.target.value
                                })
                            }
                        />
                    </div>

                </div>

                <div className="settings-actions">
                    <button
                        onClick={() =>
                            saveSettings(t('admin.settingsPage.generalSaved'))
                        }
                    >
                        {t('admin.settingsPage.saveChanges')}
                    </button>
                </div>

            </div>

            {/* Notification Settings */}
            <div className="settings-section">

                <div className="settings-section-header">
                    <h2>{t('admin.settingsPage.notificationSettings')}</h2>
                    <p>{t('admin.settingsPage.notificationDescription')}</p>
                </div>

                <div className="notification-settings-list">

                    <div className="notification-setting">
                        <div>
                            <h3>{t('admin.settingsPage.emailNotifications')}</h3>
                            <p>{t('admin.settingsPage.emailNotificationsDescription')}</p>
                        </div>

                        <input
                            type="checkbox"
                            checked={notificationSettings.emailNotifications}
                            onChange={(e) =>
                                setNotificationSettings({
                                    ...notificationSettings,
                                    emailNotifications: e.target.checked
                                })
                            }
                        />
                    </div>

                    <div className="notification-setting">
                        <div>
                            <h3>{t('admin.settingsPage.inAppNotifications')}</h3>
                            <p>{t('admin.settingsPage.inAppNotificationsDescription')}</p>
                        </div>

                        <input
                            type="checkbox"
                            checked={notificationSettings.inAppNotifications}
                            onChange={(e) =>
                                setNotificationSettings({
                                    ...notificationSettings,
                                    inAppNotifications: e.target.checked
                                })
                            }
                        />
                    </div>

                    <div className="notification-setting">
                        <div>
                            <h3>{t('admin.settingsPage.newTicketNotifications')}</h3>
                            <p>{t('admin.settingsPage.newTicketNotificationsDescription')}</p>
                        </div>

                        <input
                            type="checkbox"
                            checked={notificationSettings.newTicketNotifications}
                            onChange={(e) =>
                                setNotificationSettings({
                                    ...notificationSettings,
                                    newTicketNotifications: e.target.checked
                                })
                            }
                        />
                    </div>

                    <div className="notification-setting">
                        <div>
                            <h3>{t('admin.settingsPage.ticketStatusNotifications')}</h3>
                            <p>{t('admin.settingsPage.ticketStatusNotificationsDescription')}</p>
                        </div>

                        <input
                            type="checkbox"
                            checked={notificationSettings.ticketStatusNotifications}
                            onChange={(e) =>
                                setNotificationSettings({
                                    ...notificationSettings,
                                    ticketStatusNotifications: e.target.checked
                                })
                            }
                        />
                    </div>

                    <div className="notification-setting">
                        <div>
                            <h3>{t('admin.settingsPage.slaBreachNotifications')}</h3>
                            <p>{t('admin.settingsPage.slaBreachNotificationsDescription')}</p>
                        </div>

                        <input
                            type="checkbox"
                            checked={notificationSettings.slaBreachNotifications}
                            onChange={(e) =>
                                setNotificationSettings({
                                    ...notificationSettings,
                                    slaBreachNotifications: e.target.checked
                                })
                            }
                        />
                    </div>

                </div>

                <div className="settings-actions">
                    <button
                        onClick={() =>
                            saveSettings(t('admin.settingsPage.notificationSaved'))
                        }
                    >
                        {t('admin.settingsPage.saveChanges')}
                    </button>
                </div>

            </div>

            {/* Security Settings */}
            <div className="settings-section">

                <div className="settings-section-header">
                    <h2>{t('admin.settingsPage.securitySettings')}</h2>
                    <p>{t('admin.settingsPage.securityDescription')}</p>
                </div>

                <div className="settings-form">

                    <div className="settings-field">
                        <label>{t('admin.settingsPage.sessionTimeout')}</label>

                        <select
                            value={securitySettings.sessionTimeout}
                            onChange={(e) =>
                                setSecuritySettings({
                                    ...securitySettings,
                                    sessionTimeout: e.target.value
                                })
                            }
                        >
                            <option value="15">
                                15 {t('admin.settingsPage.minutes')}
                            </option>
                            <option value="30">
                                30 {t('admin.settingsPage.minutes')}
                            </option>
                            <option value="60">
                                60 {t('admin.settingsPage.minutes')}
                            </option>
                            <option value="120">
                                120 {t('admin.settingsPage.minutes')}
                            </option>
                        </select>
                    </div>

                    <div className="settings-field">
                        <label>{t('admin.settingsPage.maxLoginAttempts')}</label>

                        <select
                            value={securitySettings.maxLoginAttempts}
                            onChange={(e) =>
                                setSecuritySettings({
                                    ...securitySettings,
                                    maxLoginAttempts: e.target.value
                                })
                            }
                        >
                            <option value="3">
                                3 {t('admin.settingsPage.attempts')}
                            </option>
                            <option value="5">
                                5 {t('admin.settingsPage.attempts')}
                            </option>
                            <option value="7">
                                7 {t('admin.settingsPage.attempts')}
                            </option>
                            <option value="10">
                                10 {t('admin.settingsPage.attempts')}
                            </option>
                        </select>
                    </div>

                </div>

                <div className="settings-actions">
                    <button
                        onClick={() =>
                            saveSettings(t('admin.settingsPage.securitySaved'))
                        }
                    >
                        {t('admin.settingsPage.saveChanges')}
                    </button>
                </div>

            </div>

        </div>
    );
}

export default AdminSettings;