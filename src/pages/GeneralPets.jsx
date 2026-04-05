import { useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/admin/general_pets";

export default function GeneralPets(){
    const [generalPets, setGeneralPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchGeneralPets() {
            try {
                setLoading(true);
                setError("");
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error("Failed to fetch general pets");
                }
                const data = await response.json();
                setGeneralPets(data.generalPets);
            } catch (error) {
                setError(error.message || "Something went wrong");
            } finally {
                setLoading(false);
            }
        }
        fetchGeneralPets();
    }, []);

    return(
        <section>
            <h2>General Pets</h2>
            {loading && <p>Loading general pets...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && generalPets.length === 0 && <p>No general pets found.</p>}
            <div className="table-container">
                <table className="center">
                    <thead>
                        <tr>
                            <th>General Pet ID</th>
                            <th>Species</th>
                            <th>Price</th>
                            <th>In Use</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && !error && generalPets.map((generalPet) => (
                            <tr key={generalPet.general_pet_id}>
                                <td>{generalPet.general_pet_id}</td>
                                <td>{generalPet.species}</td>
                                <td>{generalPet.price}</td>
                                <td>{generalPet.in_use ? "Yes" : "No"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div> 
        </section>
        
    )
}