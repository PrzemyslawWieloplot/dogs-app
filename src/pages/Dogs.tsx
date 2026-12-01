import { useState } from "react";
import { DogCard } from "../components/DogCard/DogCard";
import type { Dog } from "../types/Dog";
import dogs from "../data/dogs.json";
import "./Style.css";


export const Dogs = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const dogList: Dog[] = dogs;

  const filteredDogs = dogList.filter((dog) => {
    const inputValue = dog.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    return inputValue;
  });

  const getDogsList = () => {
    if (filteredDogs.length === 0) {
      return <span>No dogs match the search parameters.</span>;
    }
    return (
      <ul className="dogs-list">
        {filteredDogs.map((dog) => (
          <li key={dog.id}>
            <DogCard dog={dog} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className="dogs-page">
      <div className="dogs-search">
        <input
          id="dog-search"
          type="search"
          placeholder="Enter dog name..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <p>There are {filteredDogs.length} dogs that match search parameters.</p>
      {getDogsList()}
    </section>
  );
};
