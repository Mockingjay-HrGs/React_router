// src/pages/CharacterDetails.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

interface Character {
    name: string;
    gender: string;
    height: string;
    mass: string;
    birth_year: string;
    films: string[];
}

export default function CharacterDetails() {
    const { id } = useParams();
    const [character, setCharacter] = useState<Character | null>(null);
    const [filmTitles, setFilmTitles] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingFilms, setLoadingFilms] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCharacter = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await fetch(`https://swapi.dev/api/people/${id}/`);
                if (!res.ok) throw new Error("Personnage introuvable");

                const data = await res.json();
                setCharacter(data);

                // ---- Chargement des titres de films ----
                if (Array.isArray(data.films) && data.films.length > 0) {
                    setLoadingFilms(true);
                    try {
                        const filmResponses = await Promise.all(
                            data.films.map((url: string) => fetch(url))
                        );
                        const filmsData = await Promise.all(
                            filmResponses.map((r) => r.json())
                        );
                        setFilmTitles(filmsData.map((f: any) => f.title));
                    } catch {
                        // on ne bloque pas la page si les films plantent
                        setFilmTitles([]);
                    } finally {
                        setLoadingFilms(false);
                    }
                } else {
                    setFilmTitles([]);
                }
            } catch (e: any) {
                setError(e.message ?? "Erreur inconnue");
            } finally {
                setLoading(false);
            }
        };

        fetchCharacter();
    }, [id]);

    if (loading) return <p>Chargement...</p>;
    if (error) return <p className="error">{error}</p>;
    if (!character) return <p>Aucun personnage trouvé.</p>;

    return (
        <div className="card">
            <div className="card-header">
                <h1>{character.name}</h1>
                <Link to="/characters" className="btn btn-secondary">
                    ⬅ Retour à la liste
                </Link>
            </div>

            <div className="details-grid">
                <div>
                    <h2>Informations</h2>
                    <p>
                        <strong>Genre :</strong> {character.gender}
                    </p>
                    <p>
                        <strong>Taille :</strong> {character.height} cm
                    </p>
                    <p>
                        <strong>Poids :</strong> {character.mass} kg
                    </p>
                    <p>
                        <strong>Année de naissance :</strong> {character.birth_year}
                    </p>
                </div>

                <div>
                    <h2>Films</h2>
                    {loadingFilms && <p>Chargement des films...</p>}
                    {!loadingFilms && filmTitles.length === 0 && (
                        <p>Aucun film trouvé.</p>
                    )}
                    <ul className="list">
                        {filmTitles.map((title) => (
                            <li key={title} className="list-item">
                                {title}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
