import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api'; // 🔌 Tu instancia de Axios configurada
import { 
  Folder, HardDrive, LogOut, UploadCloud, 
  FileText, Image as ImageIcon, Trash2, Loader2, CheckCircle2
} from 'lucide-react';

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  
  // Estados para controlar la grúa de carga
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<string | null>(null);  
  const fileInputRef = useRef<HTMLInputElement>(null);
 
  // 📂 Datos simulados para la vista (Pronto los traeremos con un GET real del backend)
  const mockFiles = [
    { id: 1, name: 'mapa_del_tesoro.pdf', size: '4.2 MB', type: 'document', date: 'Hoy' },
    { id: 2, name: 'foto_tripulacion.png', size: '12.8 MB', type: 'image', date: 'Ayer' },
  ];

  // 🎛️ MANEJADORES DEL DRAG & DROP (Eventos del Navegador)
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true); // Enciende el brillo visual azul/verde al sostener el archivo encima
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDragLeave = () => {
    setIsDragging(false); // Apaga el brillo si sacas el archivo de la zona sin soltarlo
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      uploadFileToServer(file); // Envía el archivo capturado por el aire
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      uploadFileToServer(e.target.files[0]); // Envía el archivo seleccionado por ventana de clics
    }
  };

  const handleDragEnter = (e: React.DragEvent) => {
  e.preventDefault();
  setIsDragging(true);
};

  // 🚀 FUNCIÓN MAESTRA: Enviar el archivo real al backend en el puerto 3000
  const uploadFileToServer = async (file: File) => {
    setIsUploading(true);
    setUploadMessage(null);

    // Los archivos binarios no se pueden enviar en JSON común, se empaquetan en FormData
    const formData = new FormData();
    formData.append('file', file); // 'file' debe coincidir exactamente con upload.single('file') del backend

    try {
      // Enviamos el cargamento al endpoint del backend
      const response = await api.post('/files/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          // Aunque el backend no pide JWT estrictamente por ahora, dejamos listo el pasaporte
          'Authorization': `Bearer ${token}` 
        }
      });

      setUploadMessage(`✅ ${response.data.message}`);
      setTimeout(() => setUploadMessage(null), 4000); // Limpia el mensaje en 4 segundos
    } catch (error: any) {
      console.error(error);
      setUploadMessage('❌ Error al subir el archivo al búnker.');
    } finally {
      setIsUploading(false);
    }
  };

  const getFileIcon = (type: string) => {
    if (type === 'image') return <ImageIcon className="w-5 h-5 text-seafoam" />;
    return <FileText className="w-5 h-5 text-sand/70" />;
  };

  return (
    <div className="min-h-screen bg-abyssal flex text-sand font-sans">
      
      {/* 🧭 1. BARRA LATERAL */}
      <aside className="w-64 bg-ocean/20 border-r border-seafoam/10 p-6 flex flex-col justify-between backdrop-blur-md">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="bg-seafoam text-abyssal p-2 rounded-xl font-black text-xl shadow-lg shadow-seafoam/20">OV</div>
            <span className="text-xl font-black tracking-wider text-sand">OceanVault</span>
          </div>
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-seafoam/10 text-seafoam font-bold border border-seafoam/20 text-left cursor-pointer">
              <Folder className="w-5 h-5" />
              <span>Mi Bodega</span>
            </button>
          </nav>
        </div>
        <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-coral/10 hover:bg-coral/20 text-coral border border-coral/20 font-bold transition-all text-left cursor-pointer">
          <LogOut className="w-5 h-5" />
          <span>Abandonar Navío</span>
        </button>
      </aside>

      {/* 🌊 2. ÁREA PRINCIPAL */}
      <main className="flex-1 flex flex-col">
        <header className="h-20 border-b border-seafoam/10 px-8 flex items-center justify-between bg-ocean/10 backdrop-blur-sm">
          <div>
            <h1 className="text-sm text-seafoam/70 uppercase tracking-widest font-bold">Camarote del Capitán</h1>
            <p className="text-md font-mono text-sand/90">{user?.email}</p>
          </div>
          <div className="flex items-center gap-4 bg-abyssal/60 border border-seafoam/10 px-4 py-2 rounded-xl text-xs max-w-xs w-full">
            <HardDrive className="w-5 h-5 text-seafoam shrink-0" />
            <div className="w-full">
              <div className="flex justify-between font-bold mb-1">
                <span className="text-sand/60">Espacio Ocupado</span>
                <span className="text-seafoam">Mock MB / 5 GB</span>
              </div>
              <div className="w-full bg-ocean/50 h-2 rounded-full overflow-hidden">
                <div className="bg-seafoam h-full rounded-full" style={{ width: '4%' }}></div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 flex-1 space-y-8 overflow-y-auto">
          
          {/* 🚨 Mensaje flotante de éxito/error */}
          {uploadMessage && (
            <div className="p-4 rounded-xl text-sm font-bold bg-ocean/40 border border-seafoam/30 animate-fade-in flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-seafoam" />
              <span>{uploadMessage}</span>
            </div>
          )}

          {/* ⚡ ZONA INTERACTIVA DRAG & DROP */}
          
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDragEnter={handleDragEnter}
            onDrop={handleDrop}
            onClick={() => !isUploading && fileInputRef.current?.click()}
            className={`border-2 border-dashed p-8 rounded-2xl text-center transition-all flex flex-col items-center justify-center gap-3 group bg-ocean/10 ${
              isDragging ? 'border-seafoam bg-seafoam/5 scale-[1.01]' : 'border-seafoam/30 hover:border-seafoam hover:bg-ocean/20'
            } ${isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {/* Input invisible que se activa al hacer clic en el cuadro */}
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="hidden" 
              disabled={isUploading}
            />

            <div className="bg-seafoam/10 p-4 rounded-full border border-seafoam/20 text-seafoam group-hover:scale-110 transition-transform">
              {isUploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <UploadCloud className="w-8 h-8" />}
            </div>
            <div>
              <p className="text-base font-bold text-sand">
                {isUploading ? 'Subiendo cargamento a las bóvedas...' : 'Arrastra tus archivos aquí para asegurarlos'}
              </p>
              <p className="text-xs text-sand/40 mt-1">O haz clic para explorar las carpetas de tu equipo</p>
            </div>
          </div>

          {/* 📋 Tabla de Archivos Asegurados */}
          <div className="bg-ocean/15 border border-seafoam/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-5 border-b border-seafoam/10 bg-ocean/20">
              <h3 className="font-bold text-md text-sand">Archivos en la Bóveda (Vista Previa)</h3>
            </div>
            <div className="divide-y divide-seafoam/5">
              {mockFiles.map((file) => (
                <div key={file.id} className="p-4 flex items-center justify-between hover:bg-ocean/20 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="bg-abyssal/80 p-3 rounded-xl border border-seafoam/10 shadow-md">
                      {getFileIcon(file.type)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-sand group-hover:text-seafoam transition-colors">{file.name}</h4>
                      <p className="text-xs text-sand/40 mt-0.5">{file.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm font-mono text-sand/60">
                    <span>{file.name}</span>
                    <button className="text-coral/70 hover:text-coral p-2 rounded-lg hover:bg-coral/10 transition-all cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}