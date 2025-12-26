import { useEffect } from "react";

function Personne({ nom, age, dynamique }) {
  useEffect(() => {
    if (dynamique) {
      console.log("L'âge a changé :", age);
    }
  }, [age, dynamique]);

  return (
    <div className="ligne">
      <span><strong>Nom :</strong> {nom}</span>
      <span><strong>Âge :</strong> {age}</span>
    </div>
  );
}

export default Personne;
