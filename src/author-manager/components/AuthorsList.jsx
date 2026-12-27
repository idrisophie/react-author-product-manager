import { useContext, useEffect, useState } from "react";
import { AuthorContext } from "../context/AuthorContext.jsx";
import getAllAuthors from "../services/author.service";

function AuthorsGroup({ authors }) {
    return (
        <ol>
            {authors.map(author => (
                <AuthorRow key={author.id} author={author} />
            ))}
        </ol>
    );
}

function AuthorRow({ author }) {
    return (
        <li>
            <AuthorButton author={author} />
        </li>
    );
}

function AuthorButton({ author }) {
    const { setSelectedAuthor } = useContext(AuthorContext);

    return (
        <button onClick={() => setSelectedAuthor(author)}>
            {author.name} — {author.technology}
        </button>
    );
}

export default function AuthorsList() {
    const [authors, setAuthors] = useState([]);

    useEffect(() => {
        getAllAuthors().then(setAuthors);
    }, []);

    return (
        <div className="authors-list">
            <h2>Liste des auteurs</h2>
            <AuthorsGroup authors={authors} />
        </div>
    );
}
