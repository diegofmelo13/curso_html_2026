// Página princial que integra toda la app.

import { useState } from 'react';
import { useUsers } from '../hooks/useUsers';
import { UserList } from '../components/UserList';
import { UserForm } from '../components/UserForm';

export function Users() {
  const { users, loading, error, addUser, editUser, removeUser } = useUsers(); // Usa el hook personalizado para obtener info de usuarios, carga, error y acciones
  const [editingUser, setEditingUser] = useState(null); // Si se está editando un usuario, trae un obejto con su info, si no, trae un null
  const [showForm, setShowForm] = useState(false); // Si se muestra el form de creación
  const [message, setMessage] = useState(null); // Alertas

  // Función para crear usuario.
  const handleCreate = (data) => {
    addUser(data)
      .then(() => {
        setMessage({ type: 'success', text: 'Usuario creado exitosamente' });
        setShowForm(false);
      })
      .catch((err) => setMessage({ type: 'error', text: err.message }));
  };

  // Función para editar usuario.
  const handleEdit = (data) => {
    editUser(editingUser.id, data)
      .then(() => {
        setMessage({ type: 'success', text: 'Usuario actualizado exitosamente' });
        setEditingUser(null);
      })
      .catch((err) => setMessage({ type: 'error', text: err.message }));
  };

  // Función para eliminar usuario.
  const handleDelete = (id) => {
    if (!confirm('¿Estás seguro de eliminar este usuario?')) return;
    removeUser(id)
      .then(() => setMessage({ type: 'success', text: 'Usuario eliminado' }))
      .catch((err) => setMessage({ type: 'error', text: err.message }));
  };

  // Diseño de la página, títulos, botón para agregar usuarios 
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-6">Gestión de Usuarios</h1>

        {message && (
          <div
            className={`mb-4 p-3 rounded text-center ${
              message.type === 'success'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            + Nuevo usuario
          </button>
        </div>

        {showForm && !editingUser && (
          <UserForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        )}

        {editingUser && (
          <UserForm
            user={editingUser}
            onSubmit={handleEdit}
            onCancel={() => setEditingUser(null)}
          />
        )}

        {!showForm && !editingUser && (
          <UserList
            users={users}
            loading={loading}
            error={error}
            onEdit={setEditingUser}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}