
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Bell, X, CheckCheck } from 'lucide-react';
import './NotificationBell.css';

function NotificationBell({ label = 'Notifications' }) {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifications, setShowNotifications] = useState(false);

    const fetchNotifications = useCallback(async () => {
        try {
            const token = localStorage.getItem('authToken');

            if (!token) return;

            const response = await axios.get(
                'http://localhost:3000/api/notifications',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNotifications(response.data.notifications);
            setUnreadCount(response.data.unreadCount);
        } catch (error) {
            console.error('Unable to fetch notifications:', error);
        }
    }, []);

    useEffect(() => {
        fetchNotifications();

        const interval = setInterval(fetchNotifications, 30000);

        return () => clearInterval(interval);
    }, [fetchNotifications]);

    const markNotificationAsRead = async (id) => {
        try {
            const token = localStorage.getItem('authToken');

            await axios.patch(
                `http://localhost:3000/api/notifications/${id}/read`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchNotifications();
        } catch (error) {
            console.error('Unable to mark notification as read:', error);
        }
    };

    const markAllNotificationsAsRead = async () => {
        try {
            const token = localStorage.getItem('authToken');

            await axios.patch(
                'http://localhost:3000/api/notifications/read-all',
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchNotifications();
        } catch (error) {
            console.error('Unable to mark all notifications as read:', error);
        }
    };

    return (
        <div className="notification-wrapper">

            <button
                type="button"
                className="notification-icon"
                onClick={() => setShowNotifications(prev => !prev)}
                aria-label={label}
                aria-expanded={showNotifications}
            >
                <Bell size={21} />

                {unreadCount > 0 && (
                    <span className="notification-dot">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>

            {showNotifications && (
                <div className="notification-dropdown">

                    <div className="notification-dropdown-header">
                        <h3>
                            {label} ({unreadCount})
                        </h3>

                        <button
                            type="button"
                            onClick={() => setShowNotifications(false)}
                            aria-label="Close notifications"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {unreadCount > 0 && (
                        <button
                            type="button"
                            className="mark-all-read"
                            onClick={markAllNotificationsAsRead}
                        >
                            <CheckCheck size={16} />
                            Mark all as read
                        </button>
                    )}

                    <div className="notification-list">

                        {notifications.length === 0 ? (
                            <p className="no-notifications">
                                No notifications yet.
                            </p>
                        ) : (
                            notifications.map(notification => (
                                <div
                                    key={notification.id}
                                    className={`notification-item ${notification.isRead ? 'read' : 'unread'
                                        }`}
                                >
                                    <div className="notification-item-content">
                                        <strong>{notification.title}</strong>

                                        <p>{notification.message}</p>

                                        <small>
                                            {new Date(
                                                notification.createdAt
                                            ).toLocaleString()}
                                        </small>
                                    </div>

                                    {!notification.isRead && (
                                        <button
                                            type="button"
                                            className="mark-read-btn"
                                            onClick={() =>
                                                markNotificationAsRead(
                                                    notification.id
                                                )
                                            }
                                        >
                                            Mark read
                                        </button>
                                    )}
                                </div>
                            ))
                        )}

                    </div>
                </div>
            )}

        </div>
    );
}

export default NotificationBell;
