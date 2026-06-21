export interface SubMusculo {
  nombre: string;
  rango: string;
}

export interface MusculoRanking {
  nombre: string;
  imagen: string;
  rango: string;
  expandible: boolean;
  subMusculos?: SubMusculo[];
}

export type Rango = {
  nombre: string;
  color: string;
  min: number;
  max: number;
  imagen: string;
};

const rangos = [
  { nombre: 'Sin rango',  color: '#bdbdbd',   min: 0,  max: 0,  imagen: '/src/assets/images/rango/sin-rango.png'  },
  { nombre: 'Novato',     color: '#72513a4b', min: 1,  max: 10, imagen: '/src/assets/images/rango/novato.png'     },
  { nombre: 'Aprendiz',   color: '#13a10f4d', min: 11, max: 20, imagen: '/src/assets/images/rango/aprendiz.png'   },
  { nombre: 'Ascendente', color: '#ffd00052', min: 21, max: 30, imagen: '/src/assets/images/rango/ascendente.png' },
  { nombre: 'Titan',      color: '#0077ff5b', min: 31, max: 40, imagen: '/src/assets/images/rango/titan.png'      },
  { nombre: 'Élite',      color: '#6200ff34', min: 41, max: 50, imagen: '/src/assets/images/rango/elite.png'      },
  { nombre: 'Legendario', color: '#ff000049', min: 51, max: 60, imagen: '/src/assets/images/rango/legendario.png' },
  { nombre: 'Modo Dios',  color: '#f76300a1', min: 61, max: 70, imagen: '/src/assets/images/rango/Dios.png'       },
];

const CIRCULOS_POR_RANGO = 10;

const useRangos = () => {
  const sesionesTotales = 70;

  const getRango = (sesiones: number): Rango => {
    return [...rangos].reverse().find(r => sesiones >= r.min) ?? rangos[0];
  };

  const rangoActual = getRango(sesionesTotales);
  const rangoIndex  = rangos.findIndex(r => r.nombre === rangoActual.nombre);
  const siguienteRango = rangos[rangoIndex + 1] ?? null;

  const circulosLlenos = rangoActual.nombre === 'Sin rango'
    ? 0
    : ((sesionesTotales - rangoActual.min) % CIRCULOS_POR_RANGO);

  const musculosRanking: MusculoRanking[] = [
    {
      nombre: 'Brazos', imagen: '/src/assets/images/musculos/musculos-blancos/brazo.png',
      rango: 'Sin rango', expandible: true,
      subMusculos: [
        { nombre: 'Bíceps',   rango: 'Sin rango' },
        { nombre: 'Tríceps',  rango: 'Sin rango' },
        { nombre: 'Antebrazos', rango: 'Sin rango' },
      ],
    },
    {
      nombre: 'Piernas', imagen: '/src/assets/images/musculos/musculos-blancos/pierna.png',
      rango: 'Sin rango', expandible: true,
      subMusculos: [
        { nombre: 'Cuádriceps', rango: 'Sin rango' },
        { nombre: 'Femoral',    rango: 'Sin rango' },
        { nombre: 'Gemelos',    rango: 'Sin rango' },
        { nombre: 'Gluteos',    rango: 'Sin rango' },
        { nombre: 'Aductores',  rango: 'Sin rango' },

      ],
    },
    { nombre: 'Pecho',   imagen: '/src/assets/images/musculos/musculos-blancos/pecho.png',   rango: 'Sin rango', expandible: false },
    { nombre: 'Espalda', imagen: '/src/assets/images/musculos/musculos-blancos/espalda.png', rango: 'Sin rango', expandible: false },
    { nombre: 'Hombros', imagen: '/src/assets/images/musculos/musculos-blancos/hombro.png',  rango: 'Sin rango', expandible: false },
    { nombre: 'Abdomen', imagen: '/src/assets/images/musculos/musculos-blancos/abs.png',     rango: 'Sin rango', expandible: false },
  ];

  return {
    rangoActual, siguienteRango, circulosLlenos,
    CIRCULOS_POR_RANGO, musculosRanking, rangos,
  };
};

export default useRangos;