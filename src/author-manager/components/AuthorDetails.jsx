import { useContext } from "react";
import { AuthorContext } from "../context/AuthorContext.jsx";
import AuthorActions from "./AuthorActions.jsx";

export default function AuthorDetails() {
    const { selectedAuthor } = useContext(AuthorContext);
    const path = "/images/authors/";

    return (
        <div className="author-details">
            <img src={path + selectedAuthor.photo} alt={selectedAuthor.name} />
            <h3>{selectedAuthor.name}</h3>
            <p>
                {selectedAuthor.technology} — {selectedAuthor.country} ({selectedAuthor.yearBorn})
            </p>
            <AuthorActions />
        </div>
    );
}
