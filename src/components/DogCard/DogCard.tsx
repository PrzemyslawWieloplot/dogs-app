import type { Dog } from '../../types/Dog';
import './DogCard.css';

type DogCardProps = {
  dog: Dog;
};

export const DogCard = ({ dog: { name, weight, price, description } }: DogCardProps) => {
  return (
    <article>
        <h2 className="Name">{name}</h2>
        <div className="Details">
            <p>Waga: {weight}kg</p>
            <p>Cena: {price}zł</p>
            <p>{description}</p>
        </div>
    </article>
  );
};
