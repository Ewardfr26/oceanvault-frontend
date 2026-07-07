import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import api from '../services/api';

// 📋 Definiendo qué información guardará el timón
interface User {
  id: number;
  email: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 🔄 Al encender el barco, revisamos si el marinero ya tenía sesión guardada
  useEffect(() => {
    const savedToken = localStorage.getItem('ocean_token');
    const savedUser = localStorage.getItem('ocean_user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // 🚀 FUNCIÓN: Iniciar Sesión conectando con el backend
  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token: resToken, user: resUser } = response.data;

      setToken(resToken);
      setUser(resUser);

      localStorage.setItem('ocean_token', resToken);
      localStorage.setItem('ocean_user', JSON.stringify(resUser));
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Error al conectar con el puerto.');
    }
  };

  // 🗑️ FUNCIÓN: Abandonar el Puerto (Cerrar Sesión)
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('ocean_token');
    localStorage.removeItem('ocean_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para usar el contexto de forma fácil en las páginas
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de un AuthProvider');
  return context;
}