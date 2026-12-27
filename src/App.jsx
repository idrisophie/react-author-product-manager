import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import reactLogo from './assets/react.svg';
import './css/App.css';
import BiblioLayout from './BiblioLayout';
import Home from './components/Home';
import AuthorsList from './components/AuthorsList';
import NewAuthor from './components/NewAuthor';
import { useEffect, useState } from 'react';
import getAllAuthors from "./author-manager/services/author.service.js";

export default function App() {

  const [authors, setAuthors] = useState([]);
  
  useEffect(() => {
    getAllAuthors().then(data => setAuthors(data));
  }, []);

  function addAuthorHandler(author) {
    setAuthors(a => [author, ...a]);
  }


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/biblio' element={<BiblioLayout />} >
          <Route index element={<Home />} />
          <Route path='authors' element={<AuthorsList  data={authors} />} />
          <Route path='new-author' element={<NewAuthor  handler={ addAuthorHandler }/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
