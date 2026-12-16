import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Applications.css";

function Applications() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    // Fetch applications of logged-in student
    useEffect(() => {

        const userId = localStorage.getItem("userId");

        if (!userId) {
            navigate("/login");
            return;
        }

        fetch(
            `http://localhost:8080/api/applications/user/${userId}`
        )
            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch applications");
                }

                return response.json();

            })
            .then((data) => {

                console.log("Applications received:", data);

                setApplications(
                    Array.isArray(data) ? data : []
                );

                setLoading(false);

            })
            .catch((error) => {

                console.error(
                    "Error fetching applications:",
                    error
                );

                setLoading(false);

            });

    }, [navigate]);


    // Count application statuses

    const totalApplications = applications.length;

    const shortlisted = applications.filter(
        (application) =>
            application.status?.toLowerCase() === "shortlisted"
    ).length;

    const interviews = applications.filter(
        (application) =>
            application.status?.toLowerCase() === "interview"
    ).length;

    const pending = applications.filter(
        (application) =>
            application.status?.toLowerCase() === "applied"
    ).length;


    return (

        <div className="applications-page">

            {/* NAVBAR */}

            <nav className="applications-navbar">

                <div className="applications-logo">
                    🎓 CareerLaunch
                </div>


                <div className="applications-links">

                    <Link to="/dashboard">
                        Dashboard
                    </Link>

                    <Link to="/jobs">
                        Jobs
                    </Link>

                    <Link to="/practice">
                        Practice
                    </Link>

                    <Link
                        to="/applications"
                        className="active"
                    >
                        Applications
                    </Link>

                    <Link
                        to="/"
                        className="logout-link"
                    >
                        Logout
                    </Link>

                </div>

            </nav>


            {/* MAIN */}

            <main className="applications-container">


                {/* HEADER */}

                <section className="applications-header">

                    <span className="applications-badge">
                        📊 APPLICATION TRACKER
                    </span>

                    <h1>
                        My Applications
                    </h1>

                    <p>
                        Track your placement applications
                        and stay updated on your progress.
                    </p>

                </section>



                {/* SUMMARY */}

                <div className="application-summary">


                    <div className="summary-card">

                        <div className="summary-icon blue">
                            📄
                        </div>

                        <div>

                            <h2>
                                {totalApplications}
                            </h2>

                            <p>
                                Total Applications
                            </p>

                        </div>

                    </div>



                    <div className="summary-card">

                        <div className="summary-icon green">
                            ✓
                        </div>

                        <div>

                            <h2>
                                {shortlisted}
                            </h2>

                            <p>
                                Shortlisted
                            </p>

                        </div>

                    </div>



                    <div className="summary-card">

                        <div className="summary-icon purple">
                            🎯
                        </div>

                        <div>

                            <h2>
                                {interviews}
                            </h2>

                            <p>
                                Interviews
                            </p>

                        </div>

                    </div>



                    <div className="summary-card">

                        <div className="summary-icon orange">
                            ⏳
                        </div>

                        <div>

                            <h2>
                                {pending}
                            </h2>

                            <p>
                                Pending
                            </p>

                        </div>

                    </div>

                </div>



                {/* APPLICATION SECTION */}

                <section className="application-section">


                    <div className="section-title">

                        <h2>
                            Application History
                        </h2>

                        <p>
                            Your recent placement applications
                        </p>

                    </div>



                    {/* LOADING */}

                    {loading && (

                        <div className="applications-message">

                            <div className="message-icon">
                                ⏳
                            </div>

                            <h2>
                                Loading applications...
                            </h2>

                            <p>
                                Please wait.
                            </p>

                        </div>

                    )}



                    {/* NO APPLICATIONS */}

                    {!loading && applications.length === 0 && (

                        <div className="applications-message">

                            <div className="message-icon">
                                📄
                            </div>

                            <h2>
                                No applications yet
                            </h2>

                            <p>
                                Explore available jobs
                                and apply for your first
                                opportunity.
                            </p>

                            <Link
                                to="/jobs"
                                className="browse-jobs-btn"
                            >
                                Browse Jobs →
                            </Link>

                        </div>

                    )}



                    {/* APPLICATION LIST */}

                    {!loading && applications.length > 0 && (

                        <div className="application-list">

                            {applications.map((application) => (

                                <div
                                    className="application-card"
                                    key={application.id}
                                >


                                    {/* COMPANY ICON */}

                                    <div className="application-company-icon blue">

                                        {application.company
                                            ?.charAt(0)
                                            .toUpperCase()}

                                    </div>



                                    {/* INFORMATION */}

                                    <div className="application-info">

                                        <h3>
                                            {application.role}
                                        </h3>

                                        <p className="company">
                                            {application.company}
                                        </p>

                                        <div className="application-details">

                                            <span>
                                                🆔 Job ID: {application.jobId}
                                            </span>

                                            <span>
                                                📋 Application ID: {application.id}
                                            </span>

                                        </div>

                                    </div>



                                    {/* STATUS */}

                                    <div className="application-status">

                                        <span
                                            className={`status ${
                                                application.status
                                                    ?.toLowerCase()
                                                    .replace(" ", "-")
                                            }`}
                                        >
                                            {application.status}
                                        </span>

                                    </div>



                                    {/* VIEW */}

                                    <button
                                        className="view-application"
                                        onClick={() =>
                                            alert(
                                                `Application ID: ${application.id}\nCompany: ${application.company}\nRole: ${application.role}\nStatus: ${application.status}`
                                            )
                                        }
                                    >
                                        View
                                    </button>


                                </div>

                            ))}

                        </div>

                    )}

                </section>



                {/* CTA */}

                <div className="applications-cta">

                    <div>

                        <h2>
                            Looking for more opportunities?
                        </h2>

                        <p>
                            Explore new placement opportunities
                            and apply for your dream job.
                        </p>

                    </div>

                    <Link
                        to="/jobs"
                        className="browse-jobs-btn"
                    >
                        Browse Jobs →
                    </Link>

                </div>


            </main>

        </div>

    );

}

export default Applications;