import { useEffect, useState } from 'react';
import './Users.css';

const API = 'http://localhost:5000/api/users';

function Users({ token, onBack }) {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const authHeaders = {
        Authorization: `Bearer ${token}`
    };

    // GET ALL USERS
    const fetchUsers = async () => {
        setLoading(true);

        try {
            const response = await fetch(API, {
                headers: authHeaders
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setUsers(data);

        } catch (error) {
            setMessage(error.message || 'Unable to load users');

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // CLEAR FORM
    const clearForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setEditingId(null);
        setShowForm(false);
    };

    // ADD / UPDATE USER
    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            name,
            email
        };

        if (password) {
            userData.password = password;
        }

        const url = editingId
            ? `${API}/${editingId}`
            : API;

        try {
            const response = await fetch(url, {
                method: editingId ? 'PUT' : 'POST',
                headers: {
                    ...authHeaders,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage(
                editingId
                    ? 'User updated successfully'
                    : 'User added successfully'
            );

            clearForm();
            fetchUsers();

        } catch (error) {
            setMessage(error.message || 'Operation failed');
        }
    };

    // EDIT USER
    const handleEdit = (user) => {
        setName(user.name);
        setEmail(user.email);
        setPassword('');
        setEditingId(user._id);
        setShowForm(true);
        setMessage('');
    };

    // DELETE USER
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this user?'
        );

        if (!confirmed) return;

        try {
            const response = await fetch(`${API}/${id}`, {
                method: 'DELETE',
                headers: authHeaders
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage('User deleted successfully');
            fetchUsers();

        } catch (error) {
            setMessage(error.message || 'Delete failed');
        }
    };

    const filteredUsers = users.filter((user) =>
        `${user.name} ${user.email}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div className="users-container">

            <header className="users-header">
                <div>
                    <h1>Users Management</h1>
                    <p>Manage all registered users</p>
                </div>

                <button
                    onClick={onBack}
                    className="back-button"
                >
                    Back to Dashboard
                </button>
            </header>

            {message && (
                <div className="users-message">
                    {message}
                </div>
            )}

            <div className="users-toolbar">

                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button
                    onClick={() => {
                        clearForm();
                        setShowForm(true);
                    }}
                >
                    + Add New User
                </button>

            </div>

            {showForm && (
                <form
                    className="user-form"
                    onSubmit={handleSubmit}
                >
                    <h2>
                        {editingId ? 'Edit User' : 'Add New User'}
                    </h2>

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

                    <label>
                        Password
                        {editingId && ' (Leave empty to keep current password)'}
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required={!editingId}
                        minLength={6}
                    />

                    <div className="form-actions">

                        <button type="submit">
                            {editingId ? 'Update User' : 'Add User'}
                        </button>

                        <button
                            type="button"
                            onClick={clearForm}
                        >
                            Cancel
                        </button>

                    </div>
                </form>
            )}

            <div className="users-table-container">

                {loading ? (
                    <p>Loading users...</p>
                ) : (
                    <table>

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user, index) => (
                                    <tr key={user._id}>

                                        <td>{index + 1}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>

                                        <td>
                                            <button
                                                onClick={() => handleEdit(user)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(user._id)}
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">
                                        No users found.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>
                )}

            </div>

        </div>
    );
}

export default Users;