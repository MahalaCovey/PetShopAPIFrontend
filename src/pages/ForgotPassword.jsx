import { useState } from "react";
const API_URL = "http://localhost:3000/api/auth/forgot-password";

export default function ForgotPassword({ onNavigate }) {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleForgotPasswordSubmit(event) {
        event.preventDefault();
        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            setError("Your email is required.");
            return;
        }
        try {
            setIsSubmitting(true);
            setError("");
            setMessage("");

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email: trimmedEmail })
            });

            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message || "Failed to send reset request.");
            }

            setMessage(data.message || "Reset instructions sent.");
            setEmail("");
        }
        catch (err) {
            setError(err.message || "Something went wrong.");
        }
        finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section>
            <h2>Forgot Password</h2>
            <form onSubmit={handleForgotPasswordSubmit}>
                <input
                    id="forgot-email"
                    placeholder="Please enter your email."
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)} />

                <button type="submit">
                    {isSubmitting ? "Sending.." : "Send Reset Link"}
                </button>
               <button type="button" onClick={() => onNavigate("login")}>
                    Cancel
                </button>
            </form>
            {message && <p className="success"> {message}</p>}
            {error && <p className="error"> Error: {error}</p>}
        </section>
    );
}