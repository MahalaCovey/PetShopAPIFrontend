import { useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/admin/specific_pets";

export default function SpecificPets(){
    const [specificPets, setSpecificPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchSpecificPets(){
            try {
                setLoading(true);
                setError("");
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error("Failed to fetch specific pets");
                }
                const data = await response.json();
                setSpecificPets(data.specificPets);
            } catch (error) {
                setError(error.message || "Something went wrong");
            } finally {
                setLoading(false);
            }
        }
        fetchSpecificPets();
    }, []);

    return(
        <section>
            <h2>Specific Pets</h2>
            {loading && <p>Loading specific pets...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && specificPets.length === 0 && <p>No specific pets found.</p>}
            <div className="table-cotainer">
                <table className="center">
                    <thead>
                        <tr>
                            <th>Specific Pet ID</th>
                            <th>General Pet ID</th>
                            <th>Name</th>
                            <th>Sex</th>
                            <th>Description</th>
                            <th>In Use</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && !error && specificPets.map((specificPet) => (
                            <tr key={specificPet.specific_pet_id}>
                                <td>{specificPet.specific_pet_id}</td>
                                <td>{specificPet.general_pet_id}</td>
                                <td>{specificPet.name}</td>
                                <td>{specificPet.sex}</td>
                                <td>{specificPet.description}</td>
                                <td>{specificPet.in_use ? "Yes" : "No"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}