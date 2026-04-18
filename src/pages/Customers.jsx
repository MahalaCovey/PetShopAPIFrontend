import { useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/customers";

export default function Customers({ token, customer }){
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editId, setEditId] = useState(null);
    const [editFirstName, setEditFistName] = useState("");
    const [editLastName, setEditLastName] = useState("");
    const [editEmail, setEditEmail] = useState("");
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchCustomers();
    }, []);

    async function fetchCustomers() {
        try {
            setLoading(true);
            setError("");
            const response = await fetch(API_URL, {
                // Used Claude to implement token. Before, token was not passed in 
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
    
    async function handleCustomerUpdate(id, updatedFirstName, updatedLastName, updatedEmail) {
        const trimmedUpdatedFirstName = updatedFirstName.trim();
        const trimmedUpdatedLastName = updatedLastName.trim();
        const trimmedUpdatedEmail = updatedEmail.trim();
        const normalizeUpdatedTrimmedEmail =  trimmedUpdatedEmail.toLowerCase();
        if (!trimmedUpdatedFirstName || !trimmedUpdatedLastName || !normalizeUpdatedTrimmedEmail) {
            return;
        }
        try {
            setIsUpdating(true);
            setError("");
            const response = await fetch(`${API_URL}/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    first_name: trimmedUpdatedFirstName,
                    last_name: trimmedUpdatedLastName,
                    email: normalizeUpdatedTrimmedEmail
                }),
            });
            
            if (!response.ok) {
                throw new Error("Failed to update customer.");
            }

            const updatedCustomer = await response.json();
            setCustomers((prevCustomers) => 
                prevCustomers.map((customer) => {
                    if (customer.customer_id === id) {
                        return updatedCustomer;
                    }
                    return customer;
                }),
            );
            setEditId(null);
            await fetchCustomers();
        } catch (error) {
            setError(error.message || "Something went wrong.")
        } finally {
            setIsUpdating(false);
        }
    }

    async function handleCustomerDelete(id) {
        try {
            setError("");
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error("Failed to delete customer.");
            }

            setCustomers((prevCustomers) => prevCustomers.filter((customer) => customer.customer_id !== id));
            await fetchCustomers();
        } catch (error) {
            setError(error.message || "Something went wrong.");
        }
    }

    return(
        <section>
            <h2>Customers</h2>
            {customer?.role === "admin" && editId && (
                <form onSubmit={(event) => {
                    event.preventDefault();
                    handleCustomerUpdate(editId, editFirstName, editLastName, editEmail);
                }}
                >
                    <input
                        type="text"
                        placeholder="Please enter the updated first name."
                        value={editFirstName}
                        onChange={(event) => setEditFistName(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Please enter the updated last name."
                        value={editLastName}
                        onChange={(event) => setEditLastName(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Please enter the updated email."
                        value={editEmail}
                        onChange={(event) => setEditEmail(event.target.value)}
                    />
                    <button type="submit" disabled={isUpdating}>
                        {isUpdating ? "Updating..." : "Update"}
                    </button>
                    <button type="button" onClick={() => setEditId(null)}>
                        Cancel
                    </button>
                </form>
            )}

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
                            <th>Actions</th>
                            <th></th>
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
                                <td>
                                    <button
                                        type="button"
                                        className="action-btn"
                                        onClick={() => {
                                            setEditId(customer.customer_id);
                                            setEditFistName(customer.first_name);
                                            setEditLastName(customer.last_name);
                                            setEditEmail(customer.email);
                                        }}
                                    >
                                        Update
                                    </button>
                                </td>
                                <td>                            
                                    <button
                                        type="button"
                                        className="action-btn"
                                        onClick={() => handleCustomerDelete(customer.customer_id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {loading && <p>Loading customers...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && customers.length === 0 && <p>No customers found.</p>}
        </section>
    )
}