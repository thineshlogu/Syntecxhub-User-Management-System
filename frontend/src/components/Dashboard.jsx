import './Dashboard.css';

function Dashboard({
    user,
    onLogout,
    onViewUsers,
    onViewProfile
}) {
    const isAdmin = user?.role === 'admin';

    return (
        <div className="dashboard-container">

            <aside className="sidebar">

                <h2>User Management</h2>

                <nav>
                    <button className="active">
                        Dashboard
                    </button>

                    {isAdmin && (
                        <button onClick={onViewUsers}>
                            All Users
                        </button>
                    )}

                    <button onClick={onViewProfile}>
                        My Profile
                    </button>
                </nav>

                <button
                    className="logout-button"
                    onClick={onLogout}
                >
                    Logout
                </button>

            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <h1>Dashboard</h1>

                    <p>
                        Welcome, {user?.name}!
                    </p>
                </header>

                <section className="welcome-card">
                    <h2>Welcome to User Management System</h2>

                    <p>
                        Manage your account and user information easily.
                    </p>
                </section>

                <section className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>My Profile</h3>
                        <p>{user?.name}</p>
                        <span>{user?.email}</span>

                        <button onClick={onViewProfile}>
                            View Profile
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h3>Account Type</h3>
                        <p>
                            {isAdmin ? 'Administrator' : 'Normal User'}
                        </p>
                    </div>

                    {isAdmin && (
                        <div className="dashboard-card">
                            <h3>User Management</h3>
                            <p>Manage all registered users</p>

                            <button onClick={onViewUsers}>
                                View Users
                            </button>
                        </div>
                    )}

                </section>

            </main>

        </div>
    );
}

export default Dashboard;