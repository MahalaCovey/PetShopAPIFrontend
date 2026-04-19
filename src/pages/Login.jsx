import { useState } from "react";
const API_URL = "http://localhost:3000/api/auth/login";

export default function Login({ onNavigate, onLogin }) {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        try {
            setIsSubmitting(true);
            setError("");
            setMessage("");
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "This login failed.");
            }
            setMessage("Login successful.");
            onLogin({
                token: data.token,
                customer: data.customer
            })
            console.log("About to redirect.")
            onNavigate("home");
        } catch (error) {
            setError(error.message || "Something went wrong during login.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="email"
                    name="email"
                    placeholder="Please enter your email."
                    value={formData.email}
                    onChange={handleChange}
                />
                <input 
                    type="password"
                    name="password"
                    placeholder="Please enter your password."
                    value={formData.password}
                    onChange={handleChange}
                />
                <button type="submit">
                    {isSubmitting ? "Logging in..." : "Login"}
                </button>
                {message && <p>{message}</p>}
                {error && <p>Error: {error}</p>}
            </form>
            <p>Don't have an account? <a onClick={() => onNavigate("register")} className="link">Register</a>.</p>
            {/* <p>Forgot your password? <a onClick={() => onNavigate("forgotPassword")} className="link">Send instructions</a>.</p>
            <p>Need to reset your password? <a onClick={() => onNavigate("resetPassword")} className="link">Reset it</a>.</p> */}
        </section>
    )
}