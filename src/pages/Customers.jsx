import { useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/admin/customers";

export default function Customers({ token, customer }){
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchCustomers();
    }, []);

    async function fetchCustomers() {
        try {
            setLoading(true);
            setError("");
            const response = await fetch(API_URL, {
                // Used Claude to implement token. Before token was not passed in 
                // Customers function or implemented via headers.
                headers: {
                    "Authorization": `Bearer ${token}`, 
                    "Content-Type": "application/json"
                }
            });
            if (!response.ok) {
                throw new Error("Failed to fetch customers");
            }
            const data = await response.json();
            setCustomers(data.customers);
        } catch (error) {
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return(
        <section>
            <h2>Customers</h2>
            <div className="table-container">
                <table className="center">
                    <thead>
                        <tr>
                            <th>Customer ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Member Since</th>
                            <th>In Use</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && !error && customers.map((customer) => (
                            <tr key={customer.customer_id}>
                                <td>{customer.customer_id}</td>
                                <td>{customer.first_name}</td>
                                <td>{customer.last_name}</td>
                                <td>{customer.email}</td>
                                <td>{customer.customer_role}</td>
                                <td>{customer.member_since}</td>
                                <td>{customer.in_use ? "Yes" : "No"} </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {loading && <p>Loading customers...</p>}
            {error && <p>Error: {error}</p>}
            {error && !error && customers.length === 0 && <p>No customers found.</p>}
        </section>
    )
}