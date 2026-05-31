// Hook personalizado para manejar el estado
// Gestiona el estado global de los usuarios (Si está en carrga, error, lista) 
// y las operaciones del CRUD.

import { useState, useEffect } from 'react';
import { api } from '../services/api';

// Se usa useState para guardar
export function useUsers() {
  const [users, setUsers] = useState([]); // Un array con los usuarios
  const [loading, setLoading] = useState(true); //Carga, se deja en true mientras se carga
  const [error, setError] = useState(null); // Mostrar un mensaje de error si falla


  // Operaciones del CRUD
  // Primero hace la carga, luego muestra el error (si aplica), se cargan los usuarios
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Se crea un usuario
  const addUser = async (userData) => {
    const newUser = await api.createUser(userData);
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  };

  // Se edita un usuario
  const editUser = async (id, userData) => {
    const updated = await api.updateUser(id, userData);
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
    return updated;
  };

  // se eliminar un usuario
  const removeUser = async (id) => {
    await api.deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  // Al final se exporta el listado de usuarios, el estado de carga, mensaje de error 
  // creación, actualización, eliminar y recargar todos los usuariosd desde la API
  return { users, loading, error, addUser, editUser, removeUser, refresh: fetchUsers };
}