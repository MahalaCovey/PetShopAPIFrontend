import { forwardRef, useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/general_pets"
// const API_URL2 = "http://localhost:3000/api/admin/general_pets";

export default function GeneralPets({ token, customer }){
    const [generalPets, setGeneralPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [species, setSpecies] = useState("");
    const [price, setPrice] = useState("");
    const [editId, setEditId] = useState(null);
    const [editSpecies, setEditSpecies] = useState("");
    const [editPrice, setEditPrice] = useState("");
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchGeneralPets();
    }, []);

    async function fetchGeneralPets() {
        try {
            setLoading(true);
            setError("");
            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            if (!response.ok) {
                throw new Error("Failed to fetch general pets.");
            }
            const data = await response.json();
            setGeneralPets(data.generalPets);
        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }
    
    async function handleGeneralPetSubmit(event) {
        event.preventDefault();
        const trimmedSpecies = species.trim();
        if (!trimmedSpecies) {
            return;
        }
        try {
            setIsSubmitting(true);
            setError("");
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`, 
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ 
                species: trimmedSpecies, 
                price: parseFloat(price) 
            }),
        });
        if (!response.ok) {
            throw new Error("Failed to create general pet.");
        }
        const newGeneralPet = await response.json();
        setGeneralPets((prevGeneralPets) => [...prevGeneralPets, newGeneralPet]);
        setSpecies("");
        setPrice("");
        await fetchGeneralPets(); 
        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleGeneralPetUpdate(id, updatedSpecies, updatedPrice) {
        const trimmedUpdatedSpecies = updatedSpecies.trim();
        if (!trimmedUpdatedSpecies) {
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
                    species: trimmedUpdatedSpecies, 
                    price: parseFloat(updatedPrice)
                }),
            });
            
            if (!response.ok) {
                throw new Error("Failed to update general pet.");
            }

            const updatedGeneralPet = await response.json();
            setGeneralPets((prevGeneralPets) => 
                prevGeneralPets.map((generalPet) => {
                    if (generalPet.general_pet_id === id) {
                        return updatedGeneralPet;
                    }
                    return generalPet; // Used Claude to debug and tell me to add this line. Initially overlooked it.
                }),
            );
            setEditId(null);
            await fetchGeneralPets();
        } catch (error) {
            setError(error.message || "Something went wrong.")
        } finally {
            setIsUpdating(false);
        }
    } 
    
    async function handleGeneralPetDelete(id) {
        try {
            setError("");
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error("Failed to delete general pet.");
            }

            setGeneralPets((prevGeneralPets) => prevGeneralPets.filter((generalPet) => generalPet.general_pet_id !== id));
            await fetchGeneralPets();
        } catch (error) {
            setError(error.message || "Something went wrong.");
        }
    }
    
    // Used Claude to help debug hiding form from non-admins. Initially used 
    // incorrect variable for identifying role.
    // Also used Claude to connect update form to Update buttons.

    return(
        <section>
            <h2>General Pets</h2>
            {customer?.role === "admin" && (
                <form onSubmit={handleGeneralPetSubmit}>
                    <input  
                        type="text"
                        placeholder="Please enter the species."
                        value={species}
                        onChange={(event) => setSpecies(event.target.value)}
                    />
                    <input
                        type="number" step="any"
                        placeholder="Please enter the price."
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                    />
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Adding..." : "Add"}
                    </button>
                </form>
            )}
            
            {customer?.role === "admin" && editId && (
                <form onSubmit={(event) => {
                    event.preventDefault();
                    handleGeneralPetUpdate(editId, editSpecies, editPrice);
                }}
                >
                    <input 
                        type="text"
                        placeholder="Please enter the updated species."
                        value={editSpecies}
                        onChange={(event) => setEditSpecies(event.target.value)}
                    />
                    <input 
                        type="number" step="any"
                        placeholder="Please enter the updated price."
                        value={editPrice}
                        onChange={(event) => setEditPrice(event.target.value)}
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
                            <th>General Pet ID</th>
                            <th>Species</th>
                            <th>Price</th>
                            <th>In Use</th>
                            {customer?.role === "admin" && (
                                <th>Actions</th>
                            )}
                            {customer?.role === "admin" && (
                                <th></th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && !error && generalPets.map((generalPet) => (
                            <tr key={generalPet.general_pet_id}>
                                <td>{generalPet.general_pet_id}</td>
                                <td>{generalPet.species}</td>
                                <td>{generalPet.price}</td>
                                <td>{generalPet.in_use ? "Yes" : "No"}</td>
                                {customer?.role === "admin" && (
                                    <td>
                                        <button
                                            type="button"
                                            className="action-btn"
                                            onClick={() => {
                                                setEditId(generalPet.general_pet_id);
                                                setEditSpecies(generalPet.species);
                                                setEditPrice(generalPet.price);
                                            }}
                                        >
                                            Update
                                        </button>
                                    </td>
                                )}
                                {customer?.role === "admin" && (
                                    <td>
                                        <button
                                            type="button"
                                            className="action-btn"
                                            onClick={() => handleGeneralPetDelete(generalPet.general_pet_id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div> 
            {loading && <p>Loading general pets...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && generalPets.length === 0 && <p>No general pets found.</p>}
        </section>
    )
}