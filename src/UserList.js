import React, { useEffect, useState } from "react"; 
import axios from "axios"; 

const UserList = () => {
 
  const [listOfUser, setListOfUser] = useState([]);


  useEffect(() => {
    // Faire une requête GET à l'API pour récupérer la liste des utilisateurs
    axios.get("https://jsonplaceholder.typicode.com/users")
      // Quand la réponse arrive, mettre à jour l'état avec les données reçues
      .then((response) => {
        setListOfUser(response.data);
      })
      // En cas d'erreur, afficher le message dans la console du navigateur
      .catch((error) => {
        console.error("Erreur lors de la récupération :", error);
      });
  }, []); 

  
  return (
    <div>
      <h1>Liste des utilisateurs</h1>
      <ul>
        {/* Parcourt la liste des utilisateurs et crée un élément <li> pour chacun */}
        {listOfUser.map((user) => (
          // Chaque <li> doit avoir une clé unique (ici user.id) pour aider React
          <li key={user.id}>
            {/* Affiche le nom en gras puis l'email à côté */}
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList; // Exporter ce composant pour pouvoir l'importer ailleurs
