// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import CharacterDetails from "./pages/CharacterDetails";
import Navbar from "./components/Navbar";

export default function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <Navbar />

                <main className="app-main">
                    <Routes>
                        {/* Page d'accueil */}
                        <Route path="/" element={<Home />} />

                        {/* Liste des personnages */}
                        <Route path="/characters" element={<Characters />} />

                        {/* Détails d’un personnage */}
                        <Route path="/characters/:id" element={<CharacterDetails />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}
