import { createContext, useState } from "react";

export const AuthorContext = createContext(null);

export function AuthorContextProvider({ children }) {
    const [selectedAuthor, setSelectedAuthor] = useState(null);
    const [favorites, setFavorites] = useState([]);

    function toggleFavorite(author) {
        setFavorites(prev =>
            prev.some(a => a.id === author.id)
                ? prev.filter(a => a.id !== author.id)
                : [...prev, author]
        );
    }

    return (
        <AuthorContext.Provider
            value={{ selectedAuthor, setSelectedAuthor, favorites, toggleFavorite }}
        >
            {children}
        </AuthorContext.Provider>
    );
}
