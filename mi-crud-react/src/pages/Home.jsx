// Página de Inicio: muestra una pantalla de bienvenida con un botón para ir a ver usuarios.
export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-lg text-center">
        <h1 className="text-4xl font-bold mb-4">Clientes</h1>
        <p className="text-lg mb-6">
          Gestión de usuarios para clientes 
        </p>
        <a
          href="/users"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded text-lg font-semibold"
        >
          Ir a Usuarios
        </a>
      </div>
    </div>
  );
}