import { useEffect, useState } from 'react';
import './Profile.css';

const API = 'http://localhost:5000/api/users/me';

function Profile({ token, user, onBack, onUpdate }) {
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState('');

    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch(API, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (response.ok) {
                    setName(data.name);
                    setEmail(data.email);
                } else {
                    setMessage(data.message);
                }

            } catch (error) {
                setMessage('Unable to load profile');
            }
        };

        fetchProfile();
    }, [token]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage('');

        const updateData = {
            name,
            email
        };

        if (password) {
            updateData.password = password;
        }

        try {
            const response = await fetch(API, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(updateData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            onUpdate(data.user);

            setPassword('');
            setMessage('Profile updated successfully!');

        } catch (error) {
            setMessage(error.message || 'Profile update failed');

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-container">

            <div className="profile-box">

                <h1>My Profile</h1>
                <p>Update your personal information</p>

                {message && (
                    <div className="profile-message">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>New Password</label>
                    <input
                        type="password"
                        placeholder="Leave empty to keep current password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={6}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Updating...' : 'Update Profile'}
                    </button>

                    <button
                        type="button"
                        className="profile-back"
                        onClick={onBack}
                    >
                        Back to Dashboard
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Profile;