import { useContext } from "react";
import { AuthorContext } from "../context/AuthorContext.jsx";

export default function AuthorFavoriteButton() {
    const { selectedAuthor, favorites, toggleFavorite } = useContext(AuthorContext);
    const isFavorite = favorites.some(a => a.id === selectedAuthor.id);
    return (
        <button
            className={isFavorite ? "btn-favorite active" : "btn-favorite"}
            onClick={() => toggleFavorite(selectedAuthor)}
        >
            {isFavorite ? " Favori" : "Ajouter aux favoris"}
        </button>
    );
}
