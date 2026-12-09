'use client';

import { useState, useEffect } from 'react';

const SLIDES = [
  { title: 'Plan Nacional de Educación Quinquenal 2026-2031', content: '“Primero la educación” – Ministerio de Educación' },
  { title: 'Activación', content: '¿Qué brecha de aprendizaje de Primaria requiere hoy una decisión urgente?' },
  { title: 'En Parejas', content: 'Completen: “Nuestros estudiantes necesitan fortalecer ______ porque la evidencia muestra ______”.' },
  { title: 'Diagnóstico ENLA 2025', content: '4.º grado Primaria – Nivel satisfactorio: Lectura 32.7% | Matemática 30%' },
  { title: 'Metas 2031', content: 'Lectura → 50.7% | Matemática → 48%' },
  { title: 'Ocho Intervenciones', content: 'INT.1 Soporte al estudiante | INT.2 Fortalecimiento docente | INT.3 Soporte tecnológico | INT.4 Infraestructura | INT.5 Recursos | INT.6 Desarrollo curricular | INT.7 Soporte a la gestión | INT.8 Relación con el entorno' },
  { title: 'Disposiciones Técnicas Clave', content: '8.1 Buen inicio del año escolar | 8.6 Tiempo diario de lectura | 8.7 Desarrollo de comprensión lectora | 8.8 Diagnóstico y seguimiento lector' },
  { title: 'Acción en el Territorio', content: '¿Qué brecha crítica tenemos hoy en nuestro territorio? ¿Qué acción concreta ejecutará la UGEL en el I Trimestre 2027?' }
];

function generateCode() {
  return 'PLAN-' + Math.random().toString(36).substring(2, 6).toUpperCase();
}

export default function Home() {
  const [role, setRole] = useState<'join' | 'presenter' | 'participant'>('join');
  const [roomCode, setRoomCode] = useState('');
  const [inputCode, setInputCode] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);
  const [responses, setResponses] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('room');
    if (code) {
      setInputCode(code);
    }
  }, []);

  const createRoom = () => {
    const code = generateCode();
    setRoomCode(code);
    setRole('presenter');
    window.history.pushState({}, '', `?room=${code}`);
  };

  const joinRoom = () => {
    if (!inputCode.trim()) {
      setError('Ingresa el código de sala');
      return;
    }
    setRoomCode(inputCode.trim().toUpperCase());
    setRole('participant');
    setError('');
    window.history.pushState({}, '', `?room=${inputCode.trim().toUpperCase()}`);
  };

  const addResponse = () => {
    if (currentAnswer.trim()) {
      setResponses(prev => [...prev, currentAnswer.trim()]);
      setCurrentAnswer('');
    }
  };

  const exportData = () => {
    const data = {
      room: roomCode,
      slide: slideIndex + 1,
      responses,
      timestamp: new Date().toISOString()
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resultados-${roomCode}.json`;
    a.click();
    URL.revokeObjectURL(url);

    const mailto = `mailto:d41594776l@perueduca.edu.pe?subject=Resultados%20Plan%20Quinquenal%20${roomCode}&body=${encodeURIComponent('Resultados adjuntos de la sesión ' + roomCode)}`;
    window.open(mailto);
  };

  if (role === 'join') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-indigo-700 mb-2">Plan Quinquenal</h1>
          <p className="text-gray-600 mb-1">“Primero la educación”</p>
          <p className="text-sm text-gray-500 mb-6">Aplicativo tipo Sync • Capacidad 300</p>

          <div className="space-y-4">
            <button onClick={createRoom} className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
              Crear sala (Presentador)
            </button>

            <div className="pt-2">
              <input
                type="text"
                placeholder="Código de sala (ej. PLAN-AB12)"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 mb-3"
              />
              <button onClick={joinRoom} className="w-full border-2 border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition">
                Unirse como Participante
              </button>
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-6">Datos → d41594776l@perueduca.edu.pe</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-indigo-700">Plan Nacional de Educación 2026-2031</h1>
            <p className="text-sm text-gray-500">
              Sala: <span className="font-mono font-bold text-indigo-600">{roomCode}</span> • Modo: {role === 'presenter' ? 'Presentador' : 'Participante'}
            </p>
          </div>
          <button onClick={() => { setRole('join'); setRoomCode(''); setResponses([]); }} className="text-sm text-gray-500 hover:text-gray-700">
            Salir
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 mb-6 min-h-[280px] flex flex-col justify-center">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">{SLIDES[slideIndex].title}</h2>
          <p className="text-lg text-gray-700 leading-relaxed">{SLIDES[slideIndex].content}</p>
          <div className="mt-6 text-sm text-gray-400">Slide {slideIndex + 1} de {SLIDES.length}</div>
        </div>

        {role === 'presenter' && (
          <div className="flex flex-wrap gap-3 mb-6">
            <button onClick={() => setSlideIndex(i => Math.max(0, i - 1))} className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
              ← Anterior
            </button>
            <button onClick={() => setSlideIndex(i => Math.min(SLIDES.length - 1, i + 1))} className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              Siguiente →
            </button>
            <button onClick={exportData} className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 ml-auto">
              Exportar y enviar a correo
            </button>
          </div>
        )}

        {role === 'participant' && (
          <div className="bg-white rounded-xl shadow p-6 mb-6">
            <h3 className="font-semibold mb-3 text-gray-800">Tu aporte / respuesta</h3>
            <textarea
              value={currentAnswer}
              onChange={e => setCurrentAnswer(e.target.value)}
              placeholder="Escribe tu respuesta o aporte para esta slide..."
              className="w-full border border-gray-300 rounded-lg p-3 mb-3 focus:ring-2 focus:ring-indigo-500"
              rows={3}
            />
            <button onClick={addResponse} className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
              Enviar respuesta
            </button>
          </div>
        )}

        {responses.length > 0 && (
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold mb-3 text-gray-800">Respuestas en esta sesión ({responses.length})</h3>
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {responses.map((r, i) => (
                <li key={i} className="text-sm text-gray-700 border-b border-gray-100 pb-2">{r}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
