
export default function AuthorCard({ name, photo, yearBorn, country, technology, photoUrl }) {

    let path = '/images/authors/';

    return (
        <div className="author-card">
            <img src={photoUrl || `${path}${photo}`} alt="auteur.jpg" />
            <div><span>{name}</span>(<span>{yearBorn}</span>)</div>
            <div>
                <span>{country}</span>
            </div>
            <div>
                <span>Technology: </span>
                <span>{technology}</span>
            </div>
        </div>
    );
}