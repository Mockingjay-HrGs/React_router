// src/components/Navbar.tsx
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="navbar">
            <div className="navbar-logo">
                <Link to="/">SWAPI Explorer</Link>
            </div>

            <nav className="navbar-links">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        "navbar-link" + (isActive ? " navbar-link-active" : "")
                    }
                >
                    Accueil
                </NavLink>
                <NavLink
                    to="/characters"
                    className={({ isActive }) =>
                        "navbar-link" + (isActive ? " navbar-link-active" : "")
                    }
                >
                    Personnages
                </NavLink>

                {/* Bouton de thème */}
                <button
                    type="button"
                    onClick={toggleTheme}
                    className="btn btn-secondary theme-toggle"
                    aria-label="Changer de thème"
                >
                    {theme === "dark" ? "☀️" : "🌙"}
                </button>
            </nav>
        </header>
    );
}
