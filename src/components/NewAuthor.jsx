import { useState } from "react";

export default function NewAuthor({ handler }) {
  const [author, setAuthor] = useState({
    id: 0,
    name: "",
    yearBorn: 0,
    country: "",
    technology: "",
    photo: "",
    photoUrl: ""
  });

  const [result, setResult] = useState('');

  function changeHandler(event) {
    setAuthor((a) => ({ ...a, [event.target.name]: event.target.value }));
  }

  function fileChangeHandler(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (file.type !== "image/jpeg") {
      window.alert("Seul le format JPG est accepté.");
      event.target.value = "";
      setAuthor((a) => ({ ...a, photo: "", photoUrl: "" }));
      return;
    }

    setAuthor((a) => ({ ...a, photo: file.name, photoUrl: URL.createObjectURL(file) })); // juste pour afficher l'image temporellement
  }

  function onClickHandler() {
    handler(author);
    setAuthor({
      id: 0,
      name: "",
      yearBorn: 0,
      country: "",
      technology: "",
      photo: "",
    });
    setResult('Auteur est bien ajoute');
  }

  return (
    <div className="new-author">
      <h1>Nouvel Auteur</h1>
      <span>{result}</span>
      <fieldset>
        <legend>Informations auteur</legend>
        <div>
          <label htmlFor="id">Identificateur: </label>
          <input type="number" id="id" name="id" value={author.id} onChange={changeHandler}/>
        </div>
        <div>
          <label htmlFor="name">Nom d'auteur: </label>
          <input type="text" id="name" name="name" value={author.name} onChange={changeHandler}/>
        </div>
        <div>
          <label htmlFor="yearBorn">Ne le: </label>
          <input type="number" id="yearBorn" name="yearBorn" value={author.yearBorn}onChange={changeHandler} />
        </div>
        <div>
          <label htmlFor="country">Country: </label>
          <input type="text" id="country" name="country" value={author.country}onChange={changeHandler} />
        </div>
        <div>
          <label htmlFor="technology">Technologie: </label>
          <input type="text" id="technology" name="technology" value={author.technology} onChange={changeHandler}/>
        </div>

        <div>
          <label htmlFor="photo">Image: </label>
          <input type="file" id="photo" name="photo" onChange={fileChangeHandler} accept=".jpg,.jpeg,image/jpeg" />
        </div>
      </fieldset>

      <div>
        <button onClick={onClickHandler}>Ajouter auteur</button>
      </div>
    </div>
  );
}
