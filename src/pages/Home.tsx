// src/pages/Home.tsx
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="card">
            <h1>Bienvenue sur STARS WARS Explorer</h1>
            <p>
                Clique sur le bouton ci-dessous pour voir la liste des personnages et
                accéder à leurs fiches détaillées.
            </p>

            <Link to="/characters" className="btn">
                Voir les personnages
            </Link>
        </div>
    );
}
