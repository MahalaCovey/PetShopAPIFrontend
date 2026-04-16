import { useState } from "react";
const API_URL = "http://localhost:3000/api/auth/register";

export default function Register({ onNavigate, onLogin }) {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value}));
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
                throw new Error(data.message || "Registration failed.");
            }

            setMessage("Registration successful.");
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                password: ""
            });

            onLogin({
                token: data.token,
                customer: data.customer
            })

            onNavigate("home");
        } catch (error) {
            setError(error.message || "Something went wrong during registration.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return(
        <section>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="firstName"
                    placeholder="Please enter your first name."
                    value={formData.firstName}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="lastName"
                    placeholder="Please enter your last name."
                    value={formData.lastName}
                    onChange={handleChange}
                />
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
                    {isSubmitting ? "Registering..." : "Register"}
                </button>
            </form>
            <p>Already have an account? <a onClick={() => onNavigate("login")} className="register-login-link">Login</a>.</p>
        </section>
    );
}