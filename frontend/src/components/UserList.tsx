import type { User } from "../services/users";

type UserListProps = {
  users: User[];
  onDelete: (id: string) => void;
};

export const UserList = ({ users, onDelete }: UserListProps) => (
  <div className="card">
    <h3>Usuarios</h3>
    {users.length === 0 ? (
      <p>No hay usuarios.</p>
    ) : (
      <ul className="list">
        {users.map((user) => (
          <li key={user.id}>
            <div>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <span className={user.isActive ? "badge badge--ok" : "badge badge--warn"}>
                {user.isActive ? "Activo" : "Inactivo"}
              </span>
            </div>
            <button type="button" onClick={() => onDelete(user.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    )}
  </div>
);
