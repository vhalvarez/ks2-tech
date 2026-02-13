import { useEffect, useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  Edit2,
  Trash2
} from "lucide-react";
import { createUser, deleteUser, listUsers, type User } from "../services/users";
import { AddUser } from "../components/AddUser";
import { EditUserModal } from "../components/EditUserModal";
import { Layout } from "../components/layout/Layout";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../context/ToastContext";
import { getErrorMessage, SUCCESS_MESSAGES } from "../utils/errorMessages";
import clsx from "clsx";

export const UsersPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { success, error: showError } = useToast();

  const filteredUsers = useMemo(() => {
    let result = users;

    if (searchTerm) {
      result = result.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      result = result.filter(user =>
        statusFilter === "active" ? user.isActive : !user.isActive
      );
    }

    return result;
  }, [users, searchTerm, statusFilter]);

  const loadUsers = async () => {
    try {
      const data = await listUsers();
      setUsers(data);
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    loadUsers().catch(console.error);
  }, []);

  const handleDelete = async (id: string) => {
    // Validar que no intente eliminarse a sí mismo
    if (currentUser?.id === id) {
      showError("No puedes eliminar tu propia cuenta mientras estás conectado.");
      return;
    }

    if(!confirm("¿Estás seguro de eliminar este usuario? Esta acción no se puede deshacer.")) return;

    try {
      await deleteUser(id);
      success(SUCCESS_MESSAGES.USER_DELETED);
      await loadUsers();
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  const handleCreate = async (input: Parameters<typeof createUser>[0]) => {
      try {
          await createUser(input);
          success(SUCCESS_MESSAGES.USER_CREATED);
          setIsAddModalOpen(false);
          await loadUsers();
      } catch (err) {
          showError(getErrorMessage(err));
          throw err; // Re-throw para que AddUser también lo maneje
      }
  }

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gestión de Usuarios</h1>
          <p className="text-slate-400">Administra el acceso, roles y detalles de usuario en la plataforma.</p>
        </div>
        <div className="flex items-center gap-3">

          <button 
            onClick={() => setIsAddModalOpen(!isAddModalOpen)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Agregar Usuario
          </button>
        </div>
      </div>

      {isAddModalOpen && (
          <div className="mb-8 p-6 bg-slate-800 rounded-xl border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4">Agregar Nuevo Usuario</h3>
              <AddUser onSubmit={handleCreate} />
          </div>
      )}

      {/* Filters */}
      <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Buscar por nombre, email o rol..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
                <select 
                    className="appearance-none bg-slate-900 border border-slate-700 text-slate-300 rounded-lg pl-4 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as "all" | "active" | "inactive")}
                >
                    <option value="all">Todos los Estados</option>
                    <option value="active">Activo</option>
                    <option value="inactive">Inactivo</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
             </div>
             <button className="p-2 border border-slate-700 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
                 <Filter className="w-5 h-5" />
             </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#1e293b] rounded-xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-900/50 text-xs uppercase font-bold text-slate-500 tracking-wider">
              <tr>

                <th className="px-6 py-4">Nombre</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Rol</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Última Actividad</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-800/30 transition-colors group">

                    <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold border border-slate-600">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-medium text-white">{user.name}</span>
                        </div>
                    </td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/20">
                            Agente
                        </span>
                    </td>
                    <td className="px-6 py-4">
                         <div className={clsx(
                             "flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium w-fit border",
                             user.isActive 
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                                : "bg-slate-500/10 text-slate-400 border-slate-500/20"
                         )}>
                             <span className={clsx("w-1.5 h-1.5 rounded-full", user.isActive ? "bg-emerald-400" : "bg-slate-400")}></span>
                             {user.isActive ? "Activo" : "Inactivo"}
                         </div>
                    </td>
                    <td className="px-6 py-4">Ahora mismo</td>
                    <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => handleEdit(user)}
                                className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                                title="Editar usuario"
                            >
                                <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => handleDelete(user.id)}
                                disabled={currentUser?.id === user.id}
                                className={clsx(
                                  "p-1.5 rounded-lg transition-colors",
                                  currentUser?.id === user.id
                                    ? "text-slate-600 cursor-not-allowed opacity-50"
                                    : "text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                                )}
                                title={currentUser?.id === user.id ? "No puedes eliminar tu propia cuenta" : "Eliminar usuario"}
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </td>
                </tr>
              ))}
              
              {filteredUsers.length === 0 && (
                  <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                          No se encontraron usuarios con esos filtros.
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination placeholder */}
        <div className="px-6 py-4 border-t border-slate-800/50 flex items-center justify-between text-xs text-slate-500">
            <span>Mostrando 1 a {filteredUsers.length} de {filteredUsers.length} resultados</span>
            <div className="flex gap-1">
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-700 hover:bg-slate-800 disabled:opacity-50" disabled>&lt;</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-blue-600 text-white font-bold">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-700 hover:bg-slate-800 disabled:opacity-50" disabled>&gt;</button>
            </div>
        </div>
      </div>

      <EditUserModal
        user={selectedUser}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={loadUsers}
      />
    </Layout>
  );
};
