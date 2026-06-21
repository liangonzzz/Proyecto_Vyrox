import { useState } from 'react';

// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────

export type Musculo =
  | 'Pecho'
  | 'Espalda'
  | 'Hombros'
  | 'Biceps'
  | 'Triceps'
  | 'Piernas'
  | 'Abdomen';

export interface RutinaGuardada {
  id: string;
  nombre: string;
  cantidadEjercicios: number;
}

export interface SesionHistorial {
  id: string;
  nombre: string;
  fecha: string; // ej: "17 jun"
  duracionMin: number;
}

export interface HistorialResumen {
  sesionesEsteMes: number;
  duracionPromedioMin: number;
  ultimasSesiones: SesionHistorial[];
}

// ─────────────────────────────────────────────
// Mock data
// TODO: reemplazar por fetch real al backend (TypeORM/Express)
// ─────────────────────────────────────────────

const MUSCULOS: Musculo[] = [
  'Pecho',
  'Espalda',
  'Hombros',
  'Biceps',
  'Triceps',
  'Piernas',
  'Abdomen',
];

const RUTINAS_MOCK: RutinaGuardada[] = [
  { id: 'r1', nombre: 'Push day', cantidadEjercicios: 5 },
  { id: 'r2', nombre: 'Pull day', cantidadEjercicios: 4 },
];

const HISTORIAL_MOCK: HistorialResumen = {
  sesionesEsteMes: 9,
  duracionPromedioMin: 54,
  ultimasSesiones: [
    { id: 's1', nombre: 'Push day', fecha: '17 jun', duracionMin: 52 },
    { id: 's2', nombre: 'Piernas', fecha: '15 jun', duracionMin: 61 },
    { id: 's3', nombre: 'Pull day', fecha: '13 jun', duracionMin: 47 },
  ],
};

// ─────────────────────────────────────────────
// Props que llegan desde el controlador (Entrenar.tsx)
// ─────────────────────────────────────────────

interface UseDashboardParams {
  onVerEjercicios: (musculos: Musculo[]) => void;
  onAbrirRutina: (rutina: RutinaGuardada) => void;
}

// ─────────────────────────────────────────────
// Hook de la view Dashboard
// ─────────────────────────────────────────────

const useDashboard = ({ onVerEjercicios, onAbrirRutina }: UseDashboardParams) => {
  const [musculosSeleccionados, setMusculosSeleccionados] = useState<Musculo[]>([
    'Hombros',
    'Triceps',
  ]);

  const toggleMusculo = (musculo: Musculo) => {
    setMusculosSeleccionados((prev) =>
      prev.includes(musculo)
        ? prev.filter((m) => m !== musculo)
        : [...prev, musculo]
    );
  };

  const verEjercicios = () => {
    onVerEjercicios(musculosSeleccionados);
  };

  const abrirRutina = (rutina: RutinaGuardada) => {
    onAbrirRutina(rutina);
  };

  return {
    musculos: MUSCULOS,
    musculosSeleccionados,
    toggleMusculo,
    verEjercicios,
    rutinas: RUTINAS_MOCK,
    abrirRutina,
    historial: HISTORIAL_MOCK,
  };
};

export default useDashboard;