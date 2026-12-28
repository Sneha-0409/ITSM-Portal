import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, UserRound } from 'lucide-react';

function SharedProfileMenu({ className = '', user }) {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const currentUser =
        user || JSON.parse(localStorage.getItem('currentUser') || 'null');

    const name = currentUser?.name || 'User';
    const eid = currentUser?.eid || '—';
    const role = currentUser?.role || 'User';
    const initial = name.charAt(0).toUpperCase();

    const handleLogout = () => {
        localStorage.removeItem('currentUser');
        setIsOpen(false);
        navigate('/');
    };

    return (
        <div className={className} style={{ position: 'relative' }}>
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}
            >
                <div className="profile-avatar">
                    {initial}
                </div>

                <div className="profile-details">
                    <h3>{name}</h3>
                    <p>{role} (EID: {eid})</p>
                </div>

                <button
                    type="button"
                    className="profile-dropdown"
                    aria-label="Toggle profile menu"
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <ChevronDown size={17} />
                </button>
            </div>

            {isOpen && (
                <div
                    style={{
                        position: 'absolute',
                        top: 'calc(100% + 12px)',
                        right: 0,
                        width: '250px',
                        background: '#fff',
                        color: '#26364a',
                        borderRadius: '10px',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.18)',
                        padding: '15px',
                        zIndex: 1000
                    }}
                >
                    <div style={{ marginBottom: '12px' }}>
                        <strong>{name}</strong>
                        <p style={{ fontSize: '12px', margin: '5px 0' }}>
                            {currentUser?.email || ''}
                        </p>
                        <p style={{ fontSize: '12px', margin: 0 }}>
                            {role} · {eid}
                        </p>
                    </div>

                    <hr style={{ border: 0, borderTop: '1px solid #eee' }} />

                    <button
                        type="button"
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '9px',
                            width: '100%',
                            padding: '10px 0',
                            border: 0,
                            background: 'transparent',
                            color: '#c0392b',
                            cursor: 'pointer',
                            textAlign: 'left'
                        }}
                    >
                        <LogOut size={16} />
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}

export default SharedProfileMenu;