import { useState } from "react";
import PetCard from "./components/PetCard";
import { pets } from "./data/petsData";

export default function App() {

  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all"
      ? pets
      : pets.filter((p) => p.tipo === filter);

  return (
    <div className="container">

      <div className="profile">
        <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
        <div>
          <h2>Lincoln Miguel</h2>
          <p>lincolnmig492@gmail.com</p>
        </div>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("cat")}>Cat</button>
        <button onClick={() => setFilter("dog")}>Dog</button>
        <button onClick={() => setFilter("bird")}>Bird</button>
        <button onClick={() => setFilter("all")}>All</button>
      </div>

      <div className="grid">
        {filtered.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>

    </div>
  );
}