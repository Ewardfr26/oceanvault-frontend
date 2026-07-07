import { useState } from 'react';
import { Anchor, Mail, Lock, ArrowRight, Ship, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext'; // 🌟 Importamos nuestro timón global

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null); // ⚠️ Estado para avistar peligros (errores)
  const [isSubmitting, setIsSubmitting] = useState(false); // ⏳ Estado mientras el paquete viaja por la red

  const { login, user } = useAuth(); // 🔌 Conectamos el conector del contexto

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);         // Limpiamos alertas del intento anterior
    setIsSubmitting(true);  // Encendemos los motores de carga

    try {
      // 🚀 Disparamos el torpedo hacia el backend a través del contexto
      await login(email, password);
      console.log('¡Conexión exitosa! Marinero a bordo.');
    } catch (err: any) {
      // 💥 Si el backend escupe un error, lo atrapamos aquí
      setError(err.message);
    } finally {
      setIsSubmitting(false); // Apagamos los motores de carga
    }
  };

  // ⚓ MODO PREVIO: Si ya inició sesión, le mostramos un saludo temporal
  // (Pronto cambiaremos esto por una redirección automática a la Bodega de Archivos)
  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-abyssal p-4 text-center">
        <div className="bg-ocean/40 p-8 rounded-2xl border border-seafoam/30 max-w-sm backdrop-blur-md">
          <Ship className="w-16 h-16 text-seafoam mx-auto mb-4 animate-bounce" />
          <h2 className="text-2xl font-black text-sand mb-2">¡Bienvenido a Bordo!</h2>
          <p className="text-seafoam text-sm mb-4">Has ingresado como: <br/><span className="text-sand font-mono">{user.email}</span></p>
          <p className="text-sand/50 text-xs">El token JWT ha sido asegurado en las bodegas del LocalStorage.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-abyssal p-4 relative overflow-hidden">
      
      {/* 🌊 Luces místicas de fondo */}
      <div className="absolute top-[-20%] left-[-10%] w-96 h-96 bg-seafoam/10 rounded-full filter blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-ocean/40 rounded-full filter blur-[120px]" />

      {/* 🚢 Contenedor Principal */}
      <div className="w-full max-w-md bg-ocean/40 backdrop-blur-md p-8 rounded-2xl border border-seafoam/20 shadow-2xl">
        
        {/* Encabezado */}
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="bg-seafoam/10 p-4 rounded-full border border-seafoam/30 text-seafoam mb-3 shadow-lg">
            <Anchor className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-sand tracking-wide">OceanVault</h2>
          <p className="text-seafoam/80 text-xs uppercase tracking-widest font-semibold mt-1">
            Entrar al Puerto Seguro
          </p>
        </div>

        {/* 🚨 CUADRO DE ERROR: Solo aparece si 'error' tiene un mensaje */}
        {error && (
          <div className="mb-5 flex items-start gap-3 bg-coral/10 border border-coral/30 text-coral p-4 rounded-xl text-sm animate-shake">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Aviso de Tormenta:</span> {error}
            </div>
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Campo: Correo */}
          <div>
            <label className="block text-xs uppercase font-bold tracking-wider text-seafoam/70 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-seafoam/50">
                <Mail className="w-5 h-5" />
              </span>
              <input
                type="email"
                required
                disabled={isSubmitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="capitan@oceanvault.com"
                className="w-full pl-11 pr-4 py-3 bg-abyssal/80 border border-seafoam/20 rounded-xl text-sand placeholder-sand/30 focus:outline-none focus:border-seafoam focus:ring-1 focus:ring-seafoam transition-all disabled:opacity-50"
              />
            </div>
          </div>

          {/* Campo: Contraseña */}
          <div>
            <label className="block text-xs uppercase font-bold tracking-wider text-seafoam/70 mb-2">
              Clave de Seguridad
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-seafoam/50">
                <Lock className="w-5 h-5" />
              </span>
              <input
                type="password"
                required
                disabled={isSubmitting}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-11 pr-4 py-3 bg-abyssal/80 border border-seafoam/20 rounded-xl text-sand placeholder-sand/30 focus:outline-none focus:border-seafoam focus:ring-1 focus:ring-seafoam transition-all disabled:opacity-50"
              />
            </div>
          </div>

          {/* Botón de Acción Dinámico */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-seafoam text-abyssal font-black py-3 px-4 rounded-xl hover:bg-seafoam/90 active:scale-[0.99] transition-all flex items-center justify-center gap-2 group shadow-lg shadow-seafoam/20 mt-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Cruzando los Mares...</span>
              </>
            ) : (
              <>
                <span>Zarpar</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Enlace al Registro */}
        <div className="mt-6 text-center border-t border-seafoam/10 pt-4">
          <p className="text-sand/60 text-sm">
            ¿Eres un marinero nuevo?{' '}
            <button className="text-seafoam font-bold hover:underline bg-transparent border-none cursor-pointer flex items-center inline-flex gap-1">
              <span>Registrar Navío</span>
              <Ship className="w-4 h-4" />
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}