// src/pages/Characters.tsx
import { useCallback, useState } from "react";
import CharacterItem from "../components/CharacterItem";

interface SwapiCharacter {
    name: string;
    url: string;
}

export default function Characters() {
    const [characters, setCharacters] = useState<SwapiCharacter[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCharacters = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await fetch("https://swapi.dev/api/people/");
            if (!res.ok) {
                throw new Error("Erreur lors du chargement des personnages");
            }

            const data = await res.json();
            setCharacters(data.results);
        } catch (e: any) {
            setError(e.message ?? "Erreur inconnue");
        } finally {
            setLoading(false);
        }
    };

    // ➜ Callback stable grâce à useCallback
    const handleCharacterClick = useCallback((id: string) => {
        console.log("Click sur le personnage id =", id);
        // ici tu pourrais mettre une logique de "sélection",
        // d'ouverture de modal, tracking analytics, etc.
    }, []); // pas de dépendances => même fonction à chaque render

    return (
        <div className="card">
            <div className="card-header">
                <h1>Liste des personnages</h1>
                <button onClick={fetchCharacters} className="btn">
                    Charger les personnages
                </button>
            </div>

            {loading && <p>Chargement...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && characters.length === 0 && !error && (
                <p>Cliques sur “Charger les personnages” pour commencer.</p>
            )}

            <ul className="list">
                {characters.map((c) => {
                    const id = c.url.split("/")[5]; // extraction de l’ID depuis l’URL

                    return (
                        <CharacterItem
                            key={c.url}
                            id={id}
                            name={c.name}
                            onClick={handleCharacterClick}
                        />
                    );
                })}
            </ul>
        </div>
    );
}
