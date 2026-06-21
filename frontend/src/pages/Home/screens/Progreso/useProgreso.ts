import { useState } from 'react';
import { insigniasData } from '../../../../components/Insignias/insigniasData';

export interface DiaEntrenado {
  dia: number;
  entrenado: boolean;
}

export interface FotoProgreso {
  id: number;
  url: string | null;
}

export interface Musculo {
  nombre: string;
  sesiones: number;
  emoji: string;
}

export interface Insignia {
  id: number;
  nombre: string;
  descripcion: string;
  emoji: string;
  ganada: boolean;
}

const useProgreso = () => {
  const racha  = 20;
  const mes    = 'JUNIO 2026';
  const hoy    = 19;

  const diasMes: DiaEntrenado[] = Array.from({ length: 30 }, (_, i) => ({
    dia:       i + 1,
    entrenado: [2,3,5,8,9,12,13,15,16,19].includes(i + 1),
  }));

  const primerDiaSemana = 0;

  const fotos: FotoProgreso[] = [
    { id: 1, url: null },
    { id: 2, url: null },
    { id: 3, url: null },
  ];

  const musculos = [
  { nombre: 'Pecho',   sesiones: 18, imagen: '/src/assets/images/musculos/pecho.png'   },
  { nombre: 'Espalda', sesiones: 14, imagen: '/src/assets/images/musculos/espalda.png' },
  { nombre: 'Piernas', sesiones: 0, imagen: '/src/assets/images/musculos/piernas.png' },
  { nombre: 'Brazos',  sesiones: 78,  imagen: '/src/assets/images/musculos/brazos.png'  },
  { nombre: 'Hombros', sesiones: 5,  imagen: '/src/assets/images/musculos/hombros.png' },
  { nombre: 'Abdomen', sesiones: 3,  imagen: '/src/assets/images/musculos/abs.png' },
];

 const insignias = insigniasData;


 const getFuego = (racha: number): string => {
  if (racha === 0)  return '/src/assets/images/Rachas/fuego_0.png';
  if (racha >= 100) return '/src/assets/images/Rachas/fuego_4.png';
  if (racha >= 60)  return '/src/assets/images/Rachas/fuego_3.png';
  if (racha >= 20)   return '/src/assets/images/Rachas/fuego_2.png';
  return '/src/assets/images/Rachas/fuego_1.png';
};

  return { racha, mes, diasMes, primerDiaSemana, fotos, musculos, insignias, hoy, fuego: getFuego(racha) };
};

export default useProgreso;