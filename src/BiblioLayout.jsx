import { Link, Outlet, useNavigate } from "react-router-dom";


export default function BiblioLayout() {

  let navigate = useNavigate();
  return (
    <div className="biblio-layout">
        <header>
            <h1>Gestion de Bibliotheque</h1>
            <nav>
              <Link to=".">Home</Link>
              <Link to="authors">Liste des auteurs</Link>
              <button onClick={ () => navigate('new-author') } >Nouvel auteur</button>
            </nav>
        </header>
        <main>
            <Outlet />
        </main>
    </div>
  );
}
