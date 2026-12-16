import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [applications, setApplications] = useState([]);
    const [testsCompleted, setTestsCompleted] = useState(0);

    useEffect(() => {

        const savedUser = localStorage.getItem("loggedInUser");
        const savedUserId = localStorage.getItem("userId");

        if (!savedUser || !savedUserId) {
            navigate("/login");
            return;
        }

        try {
            setUser(JSON.parse(savedUser));
        } catch (error) {
            console.error("Error loading user:", error);
            navigate("/login");
            return;
        }

        // Fetch applications of logged-in student
        fetch(
            `http://localhost:8080/api/applications/user/${savedUserId}`
        )
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch applications");
                }

                return response.json();
            })
            .then((data) => {
                console.log("Applications:", data);

                setApplications(
                    Array.isArray(data) ? data : []
                );
            })
            .catch((error) => {
                console.error("Error loading applications:", error);
                setApplications([]);
            });

        // Get completed aptitude tests
        const completedCount =
            Number(
                localStorage.getItem(
                    `completedTests_${savedUserId}`
                )
            ) || 0;

        setTestsCompleted(completedCount);

    }, [navigate]);


    // Logout
    const logout = () => {

        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("userId");

        navigate("/login");
    };


    if (!user) {

        return (
            <div className="dashboard-loading">
                Loading dashboard...
            </div>
        );
    }


    // Calculate application statistics
    const appliedCount = applications.length;

    const shortlistedCount =
        applications.filter(
            (app) =>
                app.status?.toLowerCase() === "shortlisted"
        ).length;


    // Preparation percentage (10% per completed test)
    const preparationPercentage =
        Math.min(testsCompleted * 10, 100);


    return (

        <div className="dashboard-page">

            {/* NAVBAR */}

            <nav className="dashboard-navbar">

                <div className="dashboard-logo">
                    🎓 CareerLaunch
                </div>

                <div className="dashboard-links">

                    <Link to="/dashboard" className="active">
                        Dashboard
                    </Link>

                    <Link to="/jobs">
                        Jobs
                    </Link>

                    <Link to="/practice">
                        Practice
                    </Link>

                    <Link to="/applications">
                        Applications
                    </Link>

                    <button
                        className="dashboard-logout"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </nav>


            {/* MAIN */}

            <main className="dashboard-container">


                {/* WELCOME */}

                <section className="dashboard-welcome">

                    <div>

                        <span className="dashboard-badge">
                            🎯 STUDENT DASHBOARD
                        </span>

                        <h1>
                            Welcome, {user.name || "Student"} 👋
                        </h1>

                        <p>
                            Keep building your skills and
                            take the next step toward your
                            dream career.
                        </p>

                    </div>

                    <div className="profile-circle">

                        {user.name
                            ?.charAt(0)
                            .toUpperCase() || "S"}

                    </div>

                </section>



                {/* STATISTICS */}

                <section className="dashboard-stats">


                    {/* APPLICATIONS */}

                    <div className="dashboard-stat-card">

                        <div className="stat-icon blue">
                            💼
                        </div>

                        <div>

                            <strong>
                                {appliedCount}
                            </strong>

                            <span>
                                Applications
                            </span>

                        </div>

                    </div>


                    {/* SHORTLISTED */}

                    <div className="dashboard-stat-card">

                        <div className="stat-icon green">
                            ✓
                        </div>

                        <div>

                            <strong>
                                {shortlistedCount}
                            </strong>

                            <span>
                                Shortlisted
                            </span>

                        </div>

                    </div>


                    {/* TESTS COMPLETED */}

                    <div className="dashboard-stat-card">

                        <div className="stat-icon purple">
                            🧠
                        </div>

                        <div>

                            <strong>
                                {testsCompleted}
                            </strong>

                            <span>
                                Tests Completed
                            </span>

                        </div>

                    </div>


                    {/* PREPARATION */}

                    <div className="dashboard-stat-card">

                        <div className="stat-icon orange">
                            ⭐
                        </div>

                        <div>

                            <strong>
                                {preparationPercentage}%
                            </strong>

                            <span>
                                Preparation
                            </span>

                        </div>

                    </div>

                </section>



                {/* QUICK ACTIONS */}

                <section className="quick-section">

                    <div className="dashboard-section-heading">

                        <h2>
                            Quick Actions
                        </h2>

                        <p>
                            Continue your placement preparation
                        </p>

                    </div>


                    <div className="quick-grid">


                        <Link
                            to="/jobs"
                            className="quick-card"
                        >

                            <div className="quick-icon blue">
                                💼
                            </div>

                            <h3>
                                Explore Jobs
                            </h3>

                            <p>
                                Find new placement opportunities
                                from top companies.
                            </p>

                            <span>
                                Explore Jobs →
                            </span>

                        </Link>



                        <Link
                            to="/practice"
                            className="quick-card"
                        >

                            <div className="quick-icon purple">
                                🧠
                            </div>

                            <h3>
                                Aptitude Practice
                            </h3>

                            <p>
                                Improve your aptitude skills
                                with practice questions.
                            </p>

                            <span>
                                Start Practice →
                            </span>

                        </Link>



                        <Link
                            to="/applications"
                            className="quick-card"
                        >

                            <div className="quick-icon green">
                                📊
                            </div>

                            <h3>
                                My Applications
                            </h3>

                            <p>
                                Track your job applications
                                and their current status.
                            </p>

                            <span>
                                View Applications →
                            </span>

                        </Link>

                    </div>

                </section>



                {/* PROFILE */}

                <section className="profile-section">

                    <div>

                        <h2>
                            Your Profile
                        </h2>

                        <p>
                            Keep your profile information
                            updated for better opportunities.
                        </p>

                    </div>


                    <div className="profile-details">

                        <div>

                            <span>Name</span>

                            <strong>
                                {user.name}
                            </strong>

                        </div>


                        <div>

                            <span>Email</span>

                            <strong>
                                {user.email}
                            </strong>

                        </div>


                        <div>

                            <span>Role</span>

                            <strong>
                                {user.role || "STUDENT"}
                            </strong>

                        </div>

                    </div>

                </section>


            </main>

        </div>

    );

}

export default Dashboard;