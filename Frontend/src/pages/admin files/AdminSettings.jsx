import { useState } from 'react';
import './AdminSettings.css';

function AdminSettings() {

    const [portalSettings, setPortalSettings] = useState({
        portalName: 'NCL ITSM Portal',
        organizationName: 'Northern Coalfields Limited',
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

    return (
        <div className="admin-settings-page">

            <div className="admin-settings-header">
                <div>
                    <h1>Settings</h1>
                    <p>
                        Manage ITSM Portal configuration and preferences.
                    </p>
                </div>
            </div>

            <div className="settings-section">

                <div className="settings-section-header">
                    <h2>General Settings</h2>
                    <p>Manage basic information about the ITSM Portal.</p>
                </div>

                <div className="settings-form">

                    <div className="settings-field">
                        <label>Portal Name</label>
                        <input
                            type="text"
                            value={portalSettings.portalName}
                            onChange={(e) =>
                                setPortalSettings({
                                    ...portalSettings,
                                    portalName: e.target.value
                                })
                            }
                        />
                    </div>

                    <div className="settings-field">
                        <label>Organization Name</label>
                        <input
                            type="text"
                            value={portalSettings.organizationName}
                            onChange={(e) =>
                                setPortalSettings({
                                    ...portalSettings,
                                    organizationName: e.target.value
                                })
                            }
                        />
                    </div>

                    <div className="settings-field">
                        <label>Support Email</label>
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
                        <label>Support Phone</label>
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
                        onClick={() => alert('General settings saved successfully!')}
                    >
                        Save Changes
                    </button>
                </div>

            </div>

            <div className="settings-section">

                <div className="settings-section-header">
                    <h2>Notification Settings</h2>
                    <p>Manage how portal notifications are configured.</p>
                </div>

                <div className="notification-settings-list">

                    <div className="notification-setting">
                        <div>
                            <h3>Email Notifications</h3>
                            <p>Enable notifications through registered email addresses.</p>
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
                            <h3>In-App Notifications</h3>
                            <p>Display notifications within the ITSM Portal.</p>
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
                            <h3>New Ticket Notifications</h3>
                            <p>Notify Admin when a new ticket is created.</p>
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
                            <h3>Ticket Status Notifications</h3>
                            <p>Notify users when ticket status changes.</p>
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
                            <h3>SLA Breach Notifications</h3>
                            <p>Notify Admin and Employee when an SLA is breached.</p>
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
                        onClick={() => alert('Notification settings saved successfully!')}
                    >
                        Save Changes
                    </button>
                </div>

            </div>

            <div className="settings-section">

                <div className="settings-section-header">
                    <h2>Security Settings</h2>
                    <p>Manage basic security policies for the ITSM Portal.</p>
                </div>

                <div className="settings-form">

                    <div className="settings-field">
                        <label>Session Timeout</label>

                        <select
                            value={securitySettings.sessionTimeout}
                            onChange={(e) =>
                                setSecuritySettings({
                                    ...securitySettings,
                                    sessionTimeout: e.target.value
                                })
                            }
                        >
                            <option value="15">15 Minutes</option>
                            <option value="30">30 Minutes</option>
                            <option value="60">60 Minutes</option>
                            <option value="120">120 Minutes</option>
                        </select>
                    </div>

                    <div className="settings-field">
                        <label>Maximum Login Attempts</label>

                        <select
                            value={securitySettings.maxLoginAttempts}
                            onChange={(e) =>
                                setSecuritySettings({
                                    ...securitySettings,
                                    maxLoginAttempts: e.target.value
                                })
                            }
                        >
                            <option value="3">3 Attempts</option>
                            <option value="5">5 Attempts</option>
                            <option value="7">7 Attempts</option>
                            <option value="10">10 Attempts</option>
                        </select>
                    </div>

                </div>

                <div className="settings-actions">
                    <button
                        onClick={() => alert('Security settings saved successfully!')}
                    >
                        Save Changes
                    </button>
                </div>

            </div>

        </div>
    );
}

export default AdminSettings;