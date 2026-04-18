import { useEffect, useState } from "react";
const API_URL = "http://localhost:3000/api/specific_pets";
// const API_URL2 = "http://localhost:3000/api/admin/specific_pets";

export default function SpecificPets({ token, customer }){
    const [specificPets, setSpecificPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [general_pet_id, setGeneralPetId] = useState("");
    const [name, setName] = useState("");
    const [sex, setSex] = useState("");
    const [description, setDescription] = useState("");
    const [editId, setEditId] = useState(null);
    const [editGeneralPetId, setEditGeneralPetId] = useState("");
    const [editName, setEditName] = useState("");
    const [editSex, setEditSex] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchSpecificPets();
    }, []);

    async function fetchSpecificPets(){
        try {
            setLoading(true);
            setError("");
            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            if (!response.ok) {
                throw new Error("Failed to fetch specific pets.");
            }
            const data = await response.json();
            setSpecificPets(data.specificPets);
        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    async function handleSpecificPetSubmit(event){
        event.preventDefault();
        const trimmedName = name.trim();
        const trimmedSex = sex.trim();
        const trimmedDescription = description.trim();
        if (!trimmedName || !trimmedSex || !trimmedDescription) {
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
                    general_pet_id: parseInt(general_pet_id),
                    name: trimmedName,
                    sex: trimmedSex,
                    description: trimmedDescription
                }),
            });
            if (!response.ok) {
                throw new Error("Failed to create specific pet.");
            }
            const newSpecificPet = await response.json();
            setSpecificPets((prevSpecificPets) => [...prevSpecificPets, newSpecificPet]);
            setGeneralPetId("");
            setName("");
            setSex("");
            setDescription("");
            await fetchSpecificPets();
        } catch (error) {
            setError(error.message || "Something went wrong.")
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleSpecificPetUpdate(id, updatedGeneralPetId, updatedName, updatedSex, updatedDescription) {
        const trimmedUpdatedName = updatedName.trim();
        const trimmedUpdatedSex = updatedSex.trim();
        const trimmedUpdatedDescription = updatedDescription.trim();
        if (!trimmedUpdatedName || !trimmedUpdatedSex || !trimmedUpdatedDescription) {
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
                    general_pet_id: parseInt(updatedGeneralPetId),
                    name: trimmedUpdatedName,
                    sex: trimmedUpdatedSex,
                    description: trimmedUpdatedDescription
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to update specific pet.")
            }

            const updatedSpecificPet = await response.json();
            setSpecificPets((prevSpecificPets) =>
                prevSpecificPets.map((specificPet) => {
                    if (specificPet.specific_pet_id === id) {
                        return updatedSpecificPet;
                    }
                    return specificPet;
                }),
            );
            setEditId(null);
            await fetchSpecificPets();
        } catch (error) {
            setError(error.message || "Something went wrong.")
        } finally {
            setIsUpdating(false);
        }
    }

    async function handleSpecificPetDelete(id) {
        try {
            setError("");
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error("Failed to delete sepcific pet.");
            }

            setSpecificPets((prevSpecificPets) => prevSpecificPets.filter((specificPet) => specificPet.specific_pet_id !== id));
            await fetchSpecificPets();
        } catch (error) {
            setError(error.message || "Something went wrong.");
        }
    }

    return(
        <section>
            <h2>Specific Pets</h2>
            {customer?.role === "admin" && (
                <form onSubmit={handleSpecificPetSubmit}>
                    <input
                        type="number"
                        placeholder="Please enter the general pet ID."
                        value={general_pet_id}
                        onChange={(event) => setGeneralPetId(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Pleae enter the name."
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Please enter the sex."
                        value={sex}
                        onChange={(event) => setSex(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Please enter the description"
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                    />
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Adding..." : "Add"}
                    </button>
                </form>
            )}

            {customer?.role === "admin" && editId && (
                <form onSubmit={(event) => {
                    event.preventDefault();
                    handleSpecificPetUpdate(editId, editGeneralPetId, editName, editSex, editDescription);
                }}
                >
                    <input
                        type="number"
                        placeholder="Please enter the updated general pet ID."
                        value={editGeneralPetId}
                        onChange={(event) => setEditGeneralPetId(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Pleae enter the updated name."
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Please enter the updated sex."
                        value={editSex}
                        onChange={(event) => setEditSex(event.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Please enter the updated description"
                        value={editDescription}
                        onChange={(event) => setEditDescription(event.target.value)}
                    />
                    <button type="submit" disabled={isUpdating}>
                        {isUpdating ? "Updating..." : "Update"}
                    </button>
                    <button type="button" onClick={() => setEditId(null)}>
                        Cancel
                    </button>
                </form>
            )}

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
                            {customer?.role === "admin" && (
                                <th>Actions</th>
                            )}
                            {customer?.role === "admin" && (
                                <th></th>
                            )}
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
                                {customer?.role === "admin" && (
                                    <td>
                                        <button
                                            type="button"
                                            className="action-btn"
                                            onClick={() => {
                                                setEditId(specificPet.specific_pet_id);
                                                setEditGeneralPetId(specificPet.general_pet_id);
                                                setEditName(specificPet.name);
                                                setEditSex(specificPet.sex);
                                                setEditDescription(specificPet.description);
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
                                            onClick={() => handleSpecificPetDelete(specificPet.specific_pet_id)}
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
            {loading && <p>Loading specific pets...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error && specificPets.length === 0 && <p>No specific pets found.</p>}
        </section>
    );
}