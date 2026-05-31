// Se configura el enrutamiento entre páginas y la barra de navegación
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Users } from './pages/Users';

// Se agrega una barra de navegación para alternar entre la pantalla de Inicio y Usuarios.
function App() {
  return (
    <Router>
      <nav className="bg-gray-800 text-white p-4">
        <div className="max-w-6xl mx-auto flex gap-4">
          <Link to="/" className="hover:text-gray-300">Inicio</Link>
          <Link to="/users" className="hover:text-gray-300">Usuarios</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </Router>
  );
}

export default App;