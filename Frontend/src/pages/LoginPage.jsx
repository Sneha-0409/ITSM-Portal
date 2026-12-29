
// import './LoginPage.css';
// import heroImg from '../assets/heroImg.png';
// import nclLogo from '../assets/nclLogo.png';

// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { mockUsers } from '../data/mockUsers.js';
// import { useAdminData } from '../context/AdminDataContext.jsx';

// function Login() {
//     const navigate = useNavigate();
//     const { users, updateUserLastLogin } = useAdminData();

//     const [userId, setUserId] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');

//     const handleLogin = (e) => {
//         e.preventDefault();
//         setError('');

//         const enteredId = userId.trim().toLowerCase();
//         const enteredPassword = password.trim();

//         const matchedUser = mockUsers.find((user) =>
//             (
//                 user.eid.toLowerCase() === enteredId ||
//                 user.email.toLowerCase() === enteredId
//             ) && user.password === enteredPassword
//         );

//         if (!matchedUser) {
//             setError('Invalid User ID or Password.');
//             return;
//         }

//         const registeredUser = users.find(
//             (user) => user.eid === matchedUser.eid
//         );

//         if (!registeredUser || !registeredUser.accessEnabled) {
//             setError('Your account is disabled. Please contact the administrator.');
//             return;
//         }

//         updateUserLastLogin(matchedUser.eid);

//         // Store the logged-in demo user for this browser session.
//         const { password: _, ...safeUser } = matchedUser;

//         localStorage.setItem(
//             'currentUser',
//             JSON.stringify(safeUser)
//         );

//         if (matchedUser.role === 'Employee') {
//             navigate('/employee');
//         } else if (matchedUser.role === 'Admin') {
//             navigate('/admin');
//         } else if (matchedUser.role === 'Technical Engineer') {
//             navigate('/engineer');
//         }
//     };

//     return (
//         <main className="login-page">
//             <div
//                 className="background-image"
//                 style={{ backgroundImage: `url(${heroImg})` }}
//             />
//             <div className="background-overlay"></div>

//             <div className="logo">
//                 <img src={nclLogo} alt="NCL Logo" />
//                 <div className="logo-divider"></div>
//                 <div className="logo-text">
//                     <span className="logo-title">NCL</span>
//                     <span className="logo-subtitle">
//                         NORTHERN COALFIELDS LIMITED
//                     </span>
//                 </div>
//             </div>

//             <section className="brand-content">
//                 <h1 className="hero-title">
//                     One platform.
//                     <br />
//                     Better IT services.
//                 </h1>
//                 <p className="hero-description">
//                     A unified platform for managing IT incidents,
//                     service requests and assets.
//                 </p>
//                 <div className="accent-line"></div>
//             </section>

//             <section className="login-card">
//                 <h2>Welcome back</h2>
//                 <p>Sign in to access the NCL ITSM Portal.</p>

//                 <form onSubmit={handleLogin}>
//                     <label htmlFor="email" className="email-label">
//                         Official Email / User ID
//                     </label>
//                     <input
//                         type="text"
//                         id="email"
//                         className="email-input"
//                         placeholder="Enter your User ID"
//                         value={userId}
//                         onChange={(e) => setUserId(e.target.value)}
//                         required
//                     />

//                     <label htmlFor="password" className="password-label">
//                         Password
//                     </label>
//                     <input
//                         type="password"
//                         id="password"
//                         className="password-input"
//                         placeholder="Enter your password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                         required
//                     />

//                     {error && (
//                         <p style={{
//                             color: '#d93025',
//                             fontSize: '13px',
//                             marginTop: '8px'
//                         }}>
//                             {error}
//                         </p>
//                     )}

//                     <a
//                         href="#"
//                         className="forgot-pass"
//                         onClick={(e) => e.preventDefault()}
//                     >
//                         Forgot Password ?
//                     </a>

//                     <button type="submit" className="sign-in">
//                         Sign In
//                     </button>
//                 </form>
//             </section>

//             <div className="brand-footer">
//                 IT SERVICE MANAGEMENT PORTAL
//             </div>
//         </main>
//     );
// }

// export default Login;



import './LoginPage.css';
import heroImg from '../assets/heroImg.png';
import nclLogo from '../assets/nclLogo.png';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();

    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch(
                'http://localhost:3000/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        employeeId: userId.trim(),
                        password: password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                setError(data.message || 'Invalid User ID or Password.');
                return;
            }

            const roleMap = {
                EMPLOYEE: 'Employee',
                ADMIN: 'Admin',
                TECHNICAL_ENGINEER: 'Technical Engineer',
            };

            const currentUser = {
                id: data.user.id,
                eid: data.user.employeeId,
                name: data.user.name,
                email: data.user.email,
                designation: data.user.designation,
                department: data.user.department,
                role: roleMap[data.user.role] || data.user.role,
            };

            // Store authentication token and safe user details.
            localStorage.setItem('authToken', data.token);
            localStorage.setItem(
                'currentUser',
                JSON.stringify(currentUser)
            );

            if (currentUser.role === 'Employee') {
                navigate('/employee');
            } else if (currentUser.role === 'Admin') {
                navigate('/admin');
            } else if (currentUser.role === 'Technical Engineer') {
                navigate('/engineer');
            } else {
                setError('Your account role is not recognized.');
                localStorage.removeItem('authToken');
                localStorage.removeItem('currentUser');
            }

        } catch (error) {
            console.error('Login error:', error);
            setError(
                'Unable to connect to the server. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <div
                className="background-image"
                style={{ backgroundImage: `url(${heroImg})` }}
            />
            <div className="background-overlay"></div>

            <div className="logo">
                <img src={nclLogo} alt="NCL Logo" />
                <div className="logo-divider"></div>
                <div className="logo-text">
                    <span className="logo-title">NCL</span>
                    <span className="logo-subtitle">
                        NORTHERN COALFIELDS LIMITED
                    </span>
                </div>
            </div>

            <section className="brand-content">
                <h1 className="hero-title">
                    One platform.
                    <br />
                    Better IT services.
                </h1>

                <p className="hero-description">
                    A unified platform for managing IT incidents,
                    service requests and assets.
                </p>

                <div className="accent-line"></div>
            </section>

            <section className="login-card">
                <h2>Welcome back</h2>
                <p>Sign in to access the NCL ITSM Portal.</p>

                <form onSubmit={handleLogin}>
                    <label htmlFor="email" className="email-label">
                        Official Email / User ID
                    </label>

                    <input
                        type="text"
                        id="email"
                        className="email-input"
                        placeholder="Enter your User ID"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        required
                    />

                    <label htmlFor="password" className="password-label">
                        Password
                    </label>

                    <input
                        type="password"
                        id="password"
                        className="password-input"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p style={{
                            color: '#d93025',
                            fontSize: '13px',
                            marginTop: '8px'
                        }}>
                            {error}
                        </p>
                    )}

                    <a
                        href="#"
                        className="forgot-pass"
                        onClick={(e) => e.preventDefault()}
                    >
                        Forgot Password ?
                    </a>

                    <button
                        type="submit"
                        className="sign-in"
                        disabled={loading}
                    >
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>
            </section>

            <div className="brand-footer">
                IT SERVICE MANAGEMENT PORTAL
            </div>
        </main>
    );
}

export default Login;
