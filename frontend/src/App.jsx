import { useEffect, useState } from 'react';
import './App.css';

import Dashboard from './components/Dashboard';
import Users from './components/Users';
import Profile from './components/Profile';

const API = 'http://localhost:5000/api';

function App() {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
        localStorage.getItem('token')
    );

    const [page, setPage] = useState('login');
    const [loading, setLoading] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [isRegister, setIsRegister] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    // CHECK EXISTING LOGIN
    useEffect(() => {
        const checkLogin = async () => {
            const savedToken = localStorage.getItem('token');

            if (!savedToken) return;

            try {
                const response = await fetch(`${API}/auth/me`, {
                    headers: {
                        Authorization: `Bearer ${savedToken}`
                    }
                });

                const data = await response.json();

                if (response.ok) {
                    setToken(savedToken);
                    setUser(data.user);
                    setPage('dashboard');
                } else {
                    localStorage.removeItem('token');
                }

            } catch (error) {
                console.error(error);
            }
        };

        checkLogin();
    }, []);

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
    };

    // LOGIN
    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage('');

        try {
            const response = await fetch(`${API}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            localStorage.setItem('token', data.token);

            setToken(data.token);
            setUser(data.user);
            setPage('dashboard');

            resetForm();

        } catch (error) {
            setMessage(error.message || 'Login failed');
            setMessageType('error');

        } finally {
            setLoading(false);
        }
    };

    // REGISTER
    const handleRegister = async (e) => {
        e.preventDefault();

        setMessage('');

        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
            setMessageType('error');
            return;
        }

        if (password.length < 6) {
            setMessage('Password must contain at least 6 characters');
            setMessageType('error');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`${API}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage('Registration successful. Please login.');
            setMessageType('success');

            resetForm();
            setIsRegister(false);

        } catch (error) {
            setMessage(error.message || 'Registration failed');
            setMessageType('error');

        } finally {
            setLoading(false);
        }
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem('token');

        setToken(null);
        setUser(null);
        setPage('login');
        setIsRegister(false);

        resetForm();
    };

    // UPDATE USER AFTER PROFILE EDIT
    const handleProfileUpdate = (updatedUser) => {
        setUser(updatedUser);
    };

    // DASHBOARD
    if (user && token && page === 'dashboard') {
        return (
            <Dashboard
                user={user}
                onLogout={handleLogout}
                onViewUsers={() => setPage('users')}
                onViewProfile={() => setPage('profile')}
            />
        );
    }

    // USERS MANAGEMENT
    if (user && token && page === 'users') {
        if (user.role !== 'admin') {
            setPage('dashboard');
            return null;
        }

        return (
            <Users
                token={token}
                onBack={() => setPage('dashboard')}
            />
        );
    }

    // PROFILE
    if (user && token && page === 'profile') {
        return (
            <Profile
                token={token}
                user={user}
                onBack={() => setPage('dashboard')}
                onUpdate={handleProfileUpdate}
            />
        );
    }

    // LOGIN / REGISTER
    return (
        <div className="login-container">
            <div className="login-box">

                <div className="login-header">
                    <h1>User Management</h1>

                    <p>
                        {isRegister
                            ? 'Create your new account'
                            : 'Welcome back! Please login to your account.'}
                    </p>
                </div>

                {message && (
                    <div className={`message ${messageType}`}>
                        {message}
                    </div>
                )}

                {isRegister ? (
                    <form onSubmit={handleRegister}>

                        <div className="input-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={6}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            className="login-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Registering...' : 'Register'}
                        </button>

                        <div className="register-link">
                            <p>
                                Already have an account?
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setIsRegister(false);
                                        setMessage('');
                                        resetForm();
                                    }}
                                >
                                    {' '}Login
                                </a>
                            </p>
                        </div>

                    </form>
                ) : (
                    <form onSubmit={handleLogin}>

                        <div className="input-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            className="login-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>

                        <div className="register-link">
                            <p>
                                Don't have an account?
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setIsRegister(true);
                                        setMessage('');
                                        resetForm();
                                    }}
                                >
                                    {' '}Register
                                </a>
                            </p>
                        </div>

                    </form>
                )}

            </div>
        </div>
    );
}

export default App;