export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-indigo-700 mb-4">Plan Quinquenal Interactive</h1>
        <p className="text-gray-600 mb-6">Presentación interactiva tipo Sync para el Plan Nacional de Educación 2026-2031</p>
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Código de sala" 
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700">
            Unirse a la sesión
          </button>
          <button className="w-full border border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50">
            Crear nueva sesión (Presentador)
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-6">Datos se guardarán en d41594776l@perueduca.edu.pe</p>
      </div>
    </div>
  );
}