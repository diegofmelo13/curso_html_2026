// Se centralizan todas las funciones que tendrá el CRUD hacia la API del backend 
// Se utilizó async/await para cada una de las funciones, como vimos en clase para mayor legibilidad
// También se hace el manejo de errores dentro del async/await
// Se llama la API:
const API_URL = 'http://localhost:8080/api/users';

export const api = {
  // 1. GET: Lista todos los usuarios
  async getUsers() {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to fetch users');
    return res.json();
  },

  // 2. GET: Se obtiene un usuario por ID
  async getUser(id) {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
  },

  // 3. POST_ Para crear cada usuario
  async createUser(data) {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to create user');
    }
    return res.json();
  },

  // 4. PUT: Actualizar usuario
  async updateUser(id, data) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to update user');
    }
    return res.json();
  },

  // 5. DELETE: Eliminar usuario
  async deleteUser(id) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete user');
    return res.ok;
  },
};