import { useState } from "react";
const API_URL = "http://localhost:3000/api/auth/reset-password";

export default function ResetPassword( {onNavigate} ){
    const [formData, setFormData] = useState({
        email: "",
        resetToken: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleResetPasswordSubmit(event) {
         if (!formData.email.trim() || !formData.resetToken.trim() || !formData.newPassword.trim()) {
            setError("All fields are required.");
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            setError("Password do not match.");
            return;
        }
        try {
            setIsSubmitting(false);
            setError("");
            setMessage("");
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-type": "application/json",
                },
                body: JSON.stringify({
                    token: formData.resetToken.trim(),
                    newPassword: formData.newPassword,
                }),
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Failed to reset password.");
            }
            setMessage(data.message || "Password reset successful.");

            setFormData({
                email: "",
                resetToken: "",
                newPassword: "",
                confirmPassword: ""
            });
        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return(
        <section>
            <h2>Reset Password</h2>
            <form onSubmit={handleResetPasswordSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Please enter your email."
                    value={formData.email}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="resetToken"
                    placeholder="Please enter your reset token."
                    value={formData.resetToken}
                    onChange={handleChange}                    
                />
                <input
                    name="newPassword"
                    type="password"
                    placeholder="Please enter your new password."
                    value={formData.newPassword}
                    onChange={handleChange}
                />
                <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Please re-type your new password."
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />
                <button type="submit">
                    {isSubmitting ? "Resetting..." : "Reset Password"}
                </button>
                <button type="button" onClick={() => onNavigate("login")}>
                    Cancel
                </button>
            </form>
            {message && <p> {message}</p>}
            {error && <p> Error: {error}</p>}
        </section>
    )
}