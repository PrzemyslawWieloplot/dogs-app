import { DogCard } from "../components/DogCard/DogCard";
import type { Dog } from "../types/Dog";
import dogs from "../data/dogs.json";
import "./Style.css";


export const Dogs = () => {
  const dogList: Dog[] = dogs;

  const getDogsList = () => {
    return (
      <>
        {dogList.map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </>
    );
  };
  
  return (
    <>
      <p>aaaa</p>
      {getDogsList()}
    </>
  )
};
