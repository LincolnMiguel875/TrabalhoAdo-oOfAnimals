export default function PetCard({ pet }) {
  return (
    <div className="card">
      <img src={pet.imagem} />
      <h3>{pet.nome}</h3>
      <p>{pet.raca}</p>
      <p>{pet.idade}</p>
      {pet.descricao && <p><b>{pet.descricao}</b></p>}
    </div>
  );
}