import { useState } from 'react';
import type { IExerciseData, Muscle } from 'react-body-highlighter';
import type { Rango, MusculoRanking } from '../../pages/Home/screens/Rangos/useRangos';

const MUSCULO_A_SLUGS: Record<string, string[]> = {
  Pecho:   ['chest'],
  Espalda: ['trapezius', 'upper-back', 'lower-back'],
  Brazos:  ['biceps', 'triceps', 'forearm'],
  Hombros: ['front-deltoids', 'back-deltoids'],
  Abdomen: ['abs', 'obliques'],
  Piernas: ['quadriceps', 'hamstring', 'calves', 'gluteal', 'adductor'],
};

const SLUG_A_MUSCULO: Record<string, string> = {};
Object.entries(MUSCULO_A_SLUGS).forEach(([nombre, slugs]) => {
  slugs.forEach(slug => { SLUG_A_MUSCULO[slug] = nombre; });
});

export interface MusculoSeleccionado {
  nombre: string;
  rango: string;
  color: string;
  subMusculos?: { nombre: string; rango: string }[];
}

const useCuerpo = (musculosRanking: MusculoRanking[], rangoActual: Rango) => {
  const [musculoSeleccionado, setMusculoSeleccionado] = useState<MusculoSeleccionado | null>(null);

  const bodyData: IExerciseData[] = musculosRanking
    .filter(m => m.rango !== 'Sin rango')
    .flatMap(m => {
      const slugs = (MUSCULO_A_SLUGS[m.nombre] ?? []) as Muscle[];
      return slugs.map(slug => ({ name: m.nombre, muscles: [slug] as Muscle[] }));
    });

  const handleClick = ({ muscle }: { muscle: string }) => {
    const nombreMusculo = SLUG_A_MUSCULO[muscle];
    if (!nombreMusculo) return;

    const musculo = musculosRanking.find(m => m.nombre === nombreMusculo);
    if (!musculo) return;

    if (musculoSeleccionado?.nombre === nombreMusculo) {
      setMusculoSeleccionado(null);
      return;
    }

    setMusculoSeleccionado({
      nombre: musculo.nombre,
      rango: musculo.rango,
      color: rangoActual.color,
      subMusculos: musculo.subMusculos,
    });
  };

  return { bodyData, musculoSeleccionado, handleClick };
};

export default useCuerpo;