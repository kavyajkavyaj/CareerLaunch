import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        branch: "",
        graduationYear: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:8080/api/users/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        password: formData.password,
                        role: "STUDENT"
                    })
                }
            );

            if (!response.ok) {
                const errorMessage = await response.text();

                alert(
                    errorMessage || "Registration failed"
                );

                return;
            }

            const data = await response.json();

            console.log("Registered Student:", data);

            alert("Registration successful!");

            navigate("/login");

        } catch (error) {

            console.error("Registration Error:", error);

            alert(
                "Unable to connect to server. Please make sure Spring Boot is running."
            );
        }
    };

    return (

        <div className="register-page">

            <div className="register-card">

                <div className="register-header">

                    <div className="register-logo">
                        🎓
                    </div>

                    <h1>Create Your Account</h1>

                    <p>
                        Start your placement preparation journey
                    </p>

                </div>


                <form onSubmit={handleRegister}>

                    <div className="form-group">

                        <label>Full Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-row">

                        <div className="form-group">

                            <label>Branch</label>

                            <select
                                name="branch"
                                value={formData.branch}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Branch
                                </option>

                                <option value="Computer Science">
                                    Computer Science
                                </option>

                                <option value="Information Science">
                                    Information Science
                                </option>

                                <option value="Electronics">
                                    Electronics
                                </option>

                                <option value="Electrical">
                                    Electrical
                                </option>

                                <option value="Mechanical">
                                    Mechanical
                                </option>

                                <option value="Civil">
                                    Civil
                                </option>

                            </select>

                        </div>


                        <div className="form-group">

                            <label>Graduation Year</label>

                            <select
                                name="graduationYear"
                                value={formData.graduationYear}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Year
                                </option>

                                <option value="2026">
                                    2026
                                </option>

                                <option value="2027">
                                    2027
                                </option>

                                <option value="2028">
                                    2028
                                </option>

                                <option value="2029">
                                    2029
                                </option>

                            </select>

                        </div>

                    </div>


                    <div className="form-group">

                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <div className="form-group">

                        <label>Confirm Password</label>

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    <button
                        type="submit"
                        className="register-btn"
                    >
                        Create Account →
                    </button>

                </form>


                <div className="login-link">

                    Already have an account?

                    <Link to="/login">
                        Login
                    </Link>

                </div>


                <div className="back-home">

                    <Link to="/">
                        ← Back to Home
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Register;