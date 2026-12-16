import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        setLoading(true);

        try {

            const response = await fetch(
                "http://localhost:8080/api/users/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            // Save logged-in user
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(data)
            );

            // Save user ID separately
            localStorage.setItem(
                "userId",
                data.id
            );

            alert("Login successful!");

            // Go to dashboard
            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            alert(
                error.message ||
                "Invalid email or password"
            );

        } finally {

            setLoading(false);

        }
    };


    return (
        <div className="login-page">

            <div className="login-card">

                {/* Logo */}

                <div className="login-logo">
                    🎓
                </div>

                <h1>Welcome Back!</h1>

                <p className="login-subtitle">
                    Login to continue your career journey
                </p>


                {/* Login Form */}

                <form onSubmit={handleLogin}>

                    <div className="form-group">

                        <label>
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                        />

                    </div>


                    <button
                        type="submit"
                        className="login-submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login →"
                        }

                    </button>

                </form>


                {/* Register */}

                <p className="register-text">

                    Don't have an account?

                    <Link to="/register">
                        Create Account
                    </Link>

                </p>


                {/* Home */}

                <Link
                    to="/"
                    className="back-home"
                >
                    ← Back to Home
                </Link>

            </div>

        </div>
    );
}

export default Login;