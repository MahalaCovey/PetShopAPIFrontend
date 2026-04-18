import { useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/bookmarks";

export default function Bookmarks({ token, customer }) {
    const [bookmarks, setBookmarks] = useState([]);
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [specific_pet_id, setSpecificPetId] = useState("");
    const [editId, setEditId] = useState(null);
    const [editSpecificPetId, setEditSpecificPetId] = useState("");
    const [editCustomerId, setEditCustomerId] = useState("");
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchBookmarks();
    }, []);

        async function fetchBookmarks() {
        try {
            setLoading(true);
            setError("");
            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!response.ok) {
                throw new Error("Failed to fetch bookmarks");
            }
            const data = await response.json();
            setBookmarks(data.bookmarks);
        } catch (error) {
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    async function handleBookmarkSubmit(event){
        event.preventDefault();
        try {
            setIsSubmitting(true);
            setError("");
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    specific_pet_id: parseInt(specific_pet_id),
                    customer_id: customer.id
                }),
            });
            if (!response.ok) {
                throw new Error("Failed to create bookmark.");
            }
            const newBookmark = await response.json();
            setBookmarks((prevBookmarks) => [...prevBookmarks, newBookmark.bookmark]);
        } catch (error) {
            setError(error.message || "Something went wrong.")
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleBookmarkUpdate(id, updatedSpecificPetId, updatedCustomerId) {
        try {
            setIsUpdating(true);
            setError("");
            const response = await fetch(`${API_URL}/${id}`, {
                method: "PATCH",
                headers : {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    specific_pet_id: parseInt(updatedSpecificPetId),
                    customer_id: parseInt(updatedCustomerId)
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to update bookmark.");
            }

            const updatedBookmark = await response.json();
            setBookmarks((prevBookmarks) => 
                prevBookmarks.map((bookmark) => {
                    if (bookmark.bookmark_id === id) {
                        return updatedBookmark;
                    }
                    return bookmark;
                }),
            );
            setEditId(null);
            await fetchBookmarks();
        } catch (error) {
            setError(error.message || "Something went wrong.")
        } finally {
            setIsUpdating(false);
        }
    }
    
    async function handleBookmarkDelete(id) {
        try {
            setError("");
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error("Failed to delete bookmark.");
            }

            setBookmarks((prevBookmarks) => prevBookmarks.filter((bookmark) => bookmark.bookmark_id !== id));
            await fetchBookmarks();
        } catch (error) {
            setError(error.message || "Something went wrong.");
        }
    }

    return (
        <section>
            <h2>Bookmarks</h2>
            <form onSubmit={handleBookmarkSubmit}>
                    <input
                        type="number"
                        placeholder="Please enter the specific pet ID."
                        value={specific_pet_id}
                        onChange={(event) => setSpecificPetId(event.target.value)}
                    />
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Adding..." : "Add"}
                    </button>
                </form>

                {editId && (
                    <form onSubmit={(event) => {
                        event.preventDefault();
                        handleBookmarkUpdate(editId, editSpecificPetId, editCustomerId);
                    }}
                    >
                        <input
                            type="number"
                            placeholder="Please enter the updated specific pet ID."
                            value={editSpecificPetId}
                            onChange={(event) => setEditSpecificPetId(event.target.value)}
                        />
                        {customer?.role === "admin" && (
                            <input
                                type="number"
                                placeholder="Please enter the updated customer ID,"
                                value={editCustomerId}
                                onChange={(event) => setEditCustomerId(event.target.value)}
                            />
                        )}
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
                            <th>Bookmark ID</th>
                            <th>Specific Pet ID</th>
                            <th>Customer ID</th>
                            <th>Bookmarked Since</th>
                            <th>In Use</th>
                            <th>
                                Actions
                            </th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && !error && bookmarks.map((bookmark) => (
                            <tr key={bookmark.bookmark_id}>
                                <td>{bookmark.bookmark_id}</td>
                                <td>{bookmark.specific_pet_id}</td>
                                <td>{bookmark.customer_id}</td>
                                <td>{bookmark.bookmarked_since}</td>
                                <td>{bookmark.in_use ? "Yes" : "No"}</td>
                                <td>
                                    <button
                                        type="button"
                                        className="action-btn"
                                        onClick={() => {
                                            setEditId(bookmark.bookmark_id);
                                            setEditSpecificPetId(bookmark.specific_pet_id);
                                            setEditCustomerId(bookmark.customer_id);
                                        }}
                                    >
                                        Update
                                    </button>
                                </td>
                                <td>
                                    <button
                                        type="button"
                                        className="action-btn"
                                        onClick={() => handleBookmarkDelete(bookmark.bookmark_id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {loading && <p>Loading bookmarks...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && bookmarks.length === 0 && <p>No bookmarks found.</p>}
        </section>
    );
}