import { useState } from 'react';
import type { Musculo, RutinaGuardada } from './views/Dashboard/useDashboard';

// ─────────────────────────────────────────────
// Views del flujo de Entrenar
// ─────────────────────────────────────────────

export type EntrenarView = 'Dashboard' | 'Ejercicios' | 'Sesion' | 'Resumen';

// Datos que viajan de una view a otra. Se va completando
// a medida que el usuario avanza en el flujo.
export interface EntrenarContext {
  musculosSeleccionados: Musculo[];
  rutinaSeleccionada: RutinaGuardada | null;
}

const useEntrenarNav = () => {
  const [activeView, setActiveView] = useState<EntrenarView>('Dashboard');

  const [context, setContext] = useState<EntrenarContext>({
    musculosSeleccionados: [],
    rutinaSeleccionada: null,
  });

  // Dashboard → Ejercicios, a partir de músculos elegidos
  const irAEjerciciosPorMusculos = (musculos: Musculo[]) => {
    setContext((prev) => ({
      ...prev,
      musculosSeleccionados: musculos,
      rutinaSeleccionada: null,
    }));
    setActiveView('Ejercicios');
  };

  // Dashboard → Ejercicios, a partir de una rutina guardada
  const irAEjerciciosPorRutina = (rutina: RutinaGuardada) => {
    setContext((prev) => ({
      ...prev,
      rutinaSeleccionada: rutina,
      musculosSeleccionados: [],
    }));
    setActiveView('Ejercicios');
  };

  const irASesion = () => setActiveView('Sesion');
  const irAResumen = () => setActiveView('Resumen');
  const volverADashboard = () => setActiveView('Dashboard');

  return {
    activeView,
    context,
    irAEjerciciosPorMusculos,
    irAEjerciciosPorRutina,
    irASesion,
    irAResumen,
    volverADashboard,
  };
};

export default useEntrenarNav;