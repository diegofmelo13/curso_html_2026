// Formulario para crear o editar un usuario con validaciones.
import { useState, useEffect } from 'react';

// Recibe: user (para saber si está creando o editando), 
// onSubmit (al enviar el form) y onCancel (si se cancela el proceso)
export function UserForm({ user, onSubmit, onCancel }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' }); // Campos definidos para el form
  const [errors, setErrors] = useState({}); // Mensajes de validación para cada campo
  const [isEditing, setIsEditing] = useState(!!user); // Si se está editando un usuario existente

  useEffect(() => {
    if (user) {
      setForm({ name: user.name, email: user.email, password: '' });
      setIsEditing(true);
    }
  }, [user]);

  // Validaciones:
  // 1. Ningún campo puede estar vacío.
  // 2. El correo debe tener un formato válido, o sea, que tenga @ y .
  // 3. Se configuró el campo de cotraseña para que pida al menos 6 caracteres
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!form.email.trim()) newErrors.email = 'El email es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Email inválido';
    if (!isEditing && !form.password.trim())
      newErrors.password = 'La contraseña es requerida';
    else if (form.password && form.password.length < 6)
      newErrors.password = 'Mínimo 6 caracteres';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Si se está editando, carga la info del nombre y el correo, pero el de contraseña queda vacío.
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name])
      setErrors({ ...errors, [e.target.name]: '' });
  };

  // Al enviar el form, hace la validación de campos, si pasa la validación, se llama la función onSubmit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  // Se muestran mensajes de error en rojo para cada campo.
  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">
        {isEditing ? 'Editar usuario' : 'Crear usuario'}
      </h2>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Nombre</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className={`w-full border p-2 rounded ${errors.name ? 'border-red-500' : ''}`}
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className={`w-full border p-2 rounded ${errors.email ? 'border-red-500' : ''}`}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Contraseña</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder={isEditing ? 'Dejar vacío para no cambiar' : ''}
          className={`w-full border p-2 rounded ${errors.password ? 'border-red-500' : ''}`}
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
      </div>

      <div className="flex gap-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {isEditing ? 'Actualizar' : 'Crear'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}