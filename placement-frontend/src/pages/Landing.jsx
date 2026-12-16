import { Link } from "react-router-dom";
import "./Landing.css";

function Landing() {
    return (
        <div className="landing-page">

            {/* Navbar */}
            <nav className="navbar">

                <div className="logo">
                    <span>🎓</span>
                    CareerLaunch
                </div>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#about">About</a>

                    <Link to="/login" className="login-btn">
                        Login
                    </Link>
                </div>

            </nav>


            {/* Hero Section */}
            <section className="hero" id="home">

                <div className="hero-content">

                    <div className="hero-badge">
                        🚀 Your Career Starts Here
                    </div>

                    <h1>
                        Build Your Career.
                        <br />
                        <span>Land Your Dream Job.</span>
                    </h1>

                    <p>
                        Prepare smarter, discover placement opportunities,
                        improve your skills and take the next step toward
                        your dream career.
                    </p>

                    <div className="hero-buttons">

                        <Link to="/login" className="primary-btn">
                            Explore Opportunities →
                        </Link>

                        <a href="#features" className="secondary-btn">
                            Start Preparation
                        </a>

                    </div>

                </div>


                {/* Dashboard Preview */}
                <div className="hero-card">

                    <div className="preview-header">
                        <span>Student Dashboard</span>
                        <span className="online-dot">●</span>
                    </div>

                    <div className="welcome-text">
                        <small>Good Morning 👋</small>

                        <h3>
                            Ready for your next opportunity?
                        </h3>
                    </div>

                    <div className="preview-stats">

                        <div>
                            <strong>24</strong>
                            <span>Open Jobs</span>
                        </div>

                        <div>
                            <strong>5</strong>
                            <span>Applications</span>
                        </div>

                        <div>
                            <strong>78%</strong>
                            <span>Test Score</span>
                        </div>

                    </div>

                    <div className="progress-box">

                        <div className="progress-title">
                            <span>Placement Preparation</span>
                            <strong>78%</strong>
                        </div>

                        <div className="progress-bar">
                            <div></div>
                        </div>

                    </div>

                </div>

            </section>


            {/* Features */}
            <section className="features" id="features">

                <div className="section-heading">

                    <span>Everything You Need</span>

                    <h2>
                        Prepare. Apply. Succeed.
                    </h2>

                    <p>
                        One platform to help you prepare for placements
                        and find the right opportunities.
                    </p>

                </div>


                <div className="feature-grid">

                    <div className="feature-card">

                        <div className="feature-icon blue">
                            💼
                        </div>

                        <h3>
                            Placement Opportunities
                        </h3>

                        <p>
                            Discover the latest job and placement
                            opportunities from different companies.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon purple">
                            🧠
                        </div>

                        <h3>
                            Aptitude Preparation
                        </h3>

                        <p>
                            Practice aptitude questions and test
                            your preparation before attending placements.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon green">
                            📊
                        </div>

                        <h3>
                            Track Applications
                        </h3>

                        <p>
                            Keep track of your applications and
                            monitor your placement progress.
                        </p>

                    </div>

                </div>

            </section>


            {/* CTA */}
            <section className="cta">

                <h2>
                    Ready to start your career journey?
                </h2>

                <p>
                    Take the first step toward your dream job today.
                </p>

                <Link to="/login" className="primary-btn">
                    Get Started →
                </Link>

            </section>


            {/* Footer */}
            <footer>

                <div className="footer-logo">
                    🎓 CareerLaunch
                </div>

                <p>
                    Student Placement Preparation Portal
                </p>

                <span>
                    © 2026 CareerLaunch
                </span>

            </footer>

        </div>
    );
}

export default Landing;