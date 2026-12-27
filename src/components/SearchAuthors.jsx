import { useState } from "react";
import AuthorCard from "./AuthorCard";

export default function SearchAuthors({ authors, title }) {

    let [keyword, setKeyword] = useState({ name: '', technology: ''});
    
        //[].filter(predicate)
        let result = authors.filter(a =>  (a.name.toLowerCase().includes(keyword.name)) 
                && (a.technology.toLowerCase().includes(keyword.technology)));

        let list = result.map(a => <AuthorCard key={a.id} {...a} />);

        function changeHandler(event) {
            // event.target => name
            const inputName = event.target.name;
            const inputValue = event.target.value.toLowerCase();
            // crochet pour evaluer la valeur
            setKeyword(kw => ({...kw, [inputName]: inputValue}));
        }
    
        return (
            <div className="search-authors">
                <h1>{ title }</h1>
                <fieldset>
                    <legend>Recherche d'un auteur</legend>
                    <div>
                        <label htmlFor="name">Nom de l'auteur: </label>
                        <input type="text" size="25" id="name" name="name" onChange={ changeHandler }/>
                    </div>
                    <div>
                        <label htmlFor="technology">Nom de la technologie: </label>
                        <input type="text" size="25" id="technology" name="technology" onChange={ changeHandler } />
                    </div>
                </fieldset>
                <div className="authors-list">
                    {list}
                </div>
            </div>
        );
}
