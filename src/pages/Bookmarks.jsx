import { useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/admin/bookmarks";

export default function Bookmarks() {
    const [bookmarks, setBookmarks] = useState([]);
    const [loading, setLoading] = useState(true); 
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchBookmarks() {
            try {
                setLoading(true);
                setError("");
                const response = await fetch(API_URL);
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
        fetchBookmarks();
    }, []);

    return (
        <section>
            <h2>Bookmarks</h2>
            {loading && <p>Loading bookmarks...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && bookmarks.length === 0 && <p>No bookmarks found.</p>}
            <div className="table-container">
                <table className="center">
                    <thead>
                        <tr>
                            <th>Bookmark ID</th>
                            <th>Specific Pet ID</th>
                            <th>Customer ID</th>
                            <th>Bookmarked Since</th>
                            <th>In Use</th>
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
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}