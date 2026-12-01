import "./Style.css";
import { Link, useParams } from "react-router";
import dogs from "../data/dogs.json";

export const DogDetails = () => {
  const { id } = useParams();
  const getDogDetails = () => {
    const dog = dogs.find((dog) => dog.id === Number(id));
    return (
        <div>
            <p>Id: </p>
            <p><strong>{dog.id}</strong></p>

            <h1>Nazwa: </h1>
            <p><strong>{dog.name}</strong></p>

            <p>Waga: </p>
            <p><strong>{dog.weight}kg</strong></p>

            <p>Cena: </p>
            <p><strong>{dog.weight}zł</strong></p>

            <p>{dog.description}</p>
        </div>
    );
  };

  return (
    <>
      <main>{getDogDetails()}</main>
      <Link to='/dogs'>wróć do listy psów</Link>
    </>
  );
};
