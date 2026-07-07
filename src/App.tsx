import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard'; // 🌟 Lo crearemos en el siguiente paso

function NavigationGuard() {
  const { user, loading } = useAuth();

  // Mientras revisamos el LocalStorage, mostramos una pantalla de carga sutil
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-abyssal text-seafoam font-mono text-sm">
        <div className="animate-pulse">Sondeando las profundidades del puerto...</div>
      </div>
    );
  }

  // 🛡️ Si hay usuario, entra al Dashboard. Si no, se queda en el Login.
  return user ? <Dashboard /> : <Login />;
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationGuard />
    </AuthProvider>
  );
}