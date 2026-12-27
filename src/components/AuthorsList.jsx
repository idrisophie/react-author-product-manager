import SearchAuthors from "./SearchAuthors";

export default function AuthorsList({ data }) {
   
       return (
        <div className="author-list">
            <SearchAuthors authors={ data }  title="Liste des auteurs"/>
        </div>
       );
    
}