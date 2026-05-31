// Se muestra una tabla con todos los usuarios y los botones para editar o eliminar cada uno.

// Recibe: users (arreglo de usuarios), loading (se deja en true mientras se carga), mensaje de error
// onEdit (función al hacer clic en edit) y onDelete (Función al hacer clic en eliminar)
export function UserList({ users, loading, error, onEdit, onDelete }) {

  // Muestra que se están cargando usuarios.
  if (loading)
    return <p className="text-center text-gray-600">Cargando usuarios...</p>;

  // Muestra mensaje de error
  if (error)
    return <p className="text-center text-red-500">Error: {error}</p>;

  // Si la cantidad de usuarios es igual a 0, muestra que no hay usuarios registrados.
  if (!users.length)
    return <p className="text-center text-gray-600">No hay usuarios registrados.</p>;

  // Si hay usuarios, muestra la tabla con los campos de ID, Nombre, Correo y las acciones
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Lista de usuarios</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">ID</th>
              <th className="border p-2">Nombre</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="text-center">
                <td className="border p-2">{user.id}</td>
                <td className="border p-2">{user.name}</td>
                <td className="border p-2">{user.email}</td>
                <td className="border p-2">
                  <button
                    onClick={() => onEdit(user)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(user.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}