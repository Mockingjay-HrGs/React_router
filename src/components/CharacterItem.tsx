// src/components/CharacterItem.tsx
import { memo, useEffect } from "react";
import { Link } from "react-router-dom";

interface CharacterItemProps {
    id: string;
    name: string;
    onClick?: (id: string) => void;
}

// Composant "de base"
function CharacterItemComponent({ id, name, onClick }: CharacterItemProps) {
    // Juste pour voir dans la console quand le composant se re-render
    useEffect(() => {
        console.log(`Render CharacterItem: ${name}`);
    });

    const handleClick = () => {
        if (onClick) {
            onClick(id);
        }
    };

    return (
        <li className="list-item" onClick={handleClick}>
            <Link to={`/characters/${id}`} className="list-link">
                {name}
            </Link>
        </li>
    );
}

// ➜ Optimisation : ne se re-render que si ses props changent
const CharacterItem = memo(CharacterItemComponent);

export default CharacterItem;
