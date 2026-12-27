import { useContext } from "react";
import { AuthorContext } from "../context/AuthorContext.jsx";
import AuthorDetails from "./AuthorDetails.jsx";

export default function AuthorCard() {
    const { selectedAuthor } = useContext(AuthorContext);

    if (!selectedAuthor) {
        return null;
    }

    return (
        <div className="author-card">
            <AuthorDetails />
        </div>
    );
}
