import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Jobs.css";

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    // Get jobs from Spring Boot
    useEffect(() => {

        fetch("http://localhost:8080/api/jobs")
            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch jobs");
                }

                return response.json();
            })
            .then((data) => {

                setJobs(data);
                setLoading(false);

            })
            .catch((error) => {

                console.error("Error fetching jobs:", error);
                setLoading(false);

            });

    }, []);


    // Search jobs
    const filteredJobs = jobs.filter((job) => {

        const searchText = search.toLowerCase();

        return (
            job.company?.toLowerCase().includes(searchText) ||
            job.role?.toLowerCase().includes(searchText) ||
            job.location?.toLowerCase().includes(searchText) ||
            job.skills?.toLowerCase().includes(searchText)
        );

    });


    // Apply for job
    const applyForJob = async (job) => {

        const application = {

            jobId: job.id,

            // Temporary student ID
            // Later we will connect this with login
            userId: 1,

            company: job.company,

            role: job.role,

            status: "Applied"
        };


        try {

            const response = await fetch(
                "http://localhost:8080/api/applications",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(application)
                }
            );


            if (!response.ok) {
                throw new Error("Application failed");
            }


            alert(
                `Successfully applied for ${job.role} at ${job.company}!`
            );

        } catch (error) {

            console.error(
                "Application error:",
                error
            );

            alert(
                "Unable to apply. Please try again."
            );

        }

    };


    return (

        <div className="jobs-page">


            {/* NAVBAR */}

            <nav className="jobs-navbar">

                <div className="jobs-logo">
                    🎓 CareerLaunch
                </div>


                <div className="jobs-nav-links">

                    <Link to="/dashboard">
                        Dashboard
                    </Link>

                    <Link
                        to="/jobs"
                        className="active"
                    >
                        Jobs
                    </Link>

                    <Link to="/practice">
                        Practice
                    </Link>

                    <Link to="/applications">
                        Applications
                    </Link>

                    <Link to="/">
                        Logout
                    </Link>

                </div>

            </nav>



            {/* HEADER */}

            <section className="jobs-header">

                <span className="jobs-badge">
                    💼 PLACEMENT OPPORTUNITIES
                </span>


                <h1>
                    Find Your Dream Job
                </h1>


                <p>
                    Explore the latest placement opportunities
                    and take the next step in your career.
                </p>


                {/* SEARCH BAR */}

                <div className="job-search">

                    <span>
                        🔍
                    </span>


                    <input
                        type="text"
                        placeholder="Search by company, role, skill..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

            </section>



            {/* JOBS */}

            <main className="jobs-container">


                {/* LOADING */}

                {loading && (

                    <div className="jobs-message">

                        <div className="loading-icon">
                            ⏳
                        </div>

                        <h2>
                            Loading opportunities...
                        </h2>

                        <p>
                            Please wait while we find the
                            latest placement opportunities.
                        </p>

                    </div>

                )}



                {/* NO JOBS */}

                {!loading &&
                    filteredJobs.length === 0 && (

                        <div className="jobs-message">

                            <div className="empty-icon">
                                🔍
                            </div>

                            <h2>
                                No jobs found
                            </h2>

                            <p>
                                Try searching for another
                                company, role or skill.
                            </p>

                        </div>

                    )}



                {/* JOB CARDS */}

                {!loading &&
                    filteredJobs.length > 0 && (

                        <div className="jobs-grid">

                            {filteredJobs.map((job) => (

                                <div
                                    className="job-card"
                                    key={job.id}
                                >


                                    {/* TOP */}

                                    <div className="job-top">

                                        <div className="company-icon">

                                            {job.company
                                                ?.charAt(0)
                                                .toUpperCase()}

                                        </div>


                                        <span className="job-status">
                                            Open
                                        </span>

                                    </div>



                                    {/* ROLE */}

                                    <h2>
                                        {job.role}
                                    </h2>


                                    {/* COMPANY */}

                                    <h3>
                                        {job.company}
                                    </h3>



                                    {/* DETAILS */}

                                    <div className="job-details">

                                        <span>
                                            📍 {job.location}
                                        </span>


                                        <span>
                                            💰 {job.salary}
                                        </span>

                                    </div>



                                    {/* SKILLS */}

                                    <div className="skills">

                                        {job.skills &&
                                            job.skills
                                                .split(",")
                                                .map(
                                                    (skill, index) => (

                                                        <span
                                                            key={index}
                                                        >
                                                            {skill.trim()}
                                                        </span>

                                                    )
                                                )}

                                    </div>



                                    {/* DESCRIPTION */}

                                    <p className="job-description">

                                        {job.description}

                                    </p>



                                    {/* APPLY BUTTON */}

                                    <button
                                        className="apply-btn"
                                        onClick={() =>
                                            applyForJob(job)
                                        }
                                    >

                                        Apply Now →

                                    </button>


                                </div>

                            ))}

                        </div>

                    )}

            </main>

        </div>

    );

}

export default Jobs;