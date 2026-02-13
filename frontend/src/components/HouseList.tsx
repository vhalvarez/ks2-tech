import type { House } from "../services/houses";

type HouseListProps = {
  houses: House[];
  onEdit: (house: House) => void;
  onDelete: (id: string) => void;
};

export const HouseList = ({ houses, onEdit, onDelete }: HouseListProps) => (
  <div className="card">
    <h3>Inmuebles</h3>
    {houses.length === 0 ? (
      <p>No hay inmuebles.</p>
    ) : (
      <ul className="list">
        {houses.map((house) => (
          <li key={house.id}>
            <div>
              <strong>{house.address}</strong>
              <span>Precio: {house.price}</span>
              <span className={house.status === "sold" ? "badge badge--warn" : "badge badge--ok"}>
                {house.status === "sold" ? "Vendido" : "Disponible"}
              </span>
            </div>
            <div className="actions">
              <button type="button" onClick={() => onEdit(house)}>
                Editar
              </button>
              <button type="button" onClick={() => onDelete(house.id)}>
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
);
