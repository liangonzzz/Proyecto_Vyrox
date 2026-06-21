import { useState, useRef } from 'react';

export type ColorAcento = 'Morado' | 'Azul' | 'Verde' | 'Rojo';
export type Modo = 'Dia' | 'Noche';
export type CampoAbierto = 'peso' | 'altura' | 'sexo' | 'color' | null;

export interface PerfilData {
  nombre: string;
  username: string;
  avatar: string;
  sesiones: number;
  racha: number;
  rangoImagen: string;
  peso: number;
  altura: number;
  sexo: string;
  color: ColorAcento;
  modo: Modo;
}

const defaultPerfil: PerfilData = {
  nombre: 'Lian González',
  username: '@liangonzz',
  avatar: 'L',
  sesiones: 47,
  racha: 7,
  rangoImagen: '/src/assets/images/rango/sin-rango.png',
  peso: 72,
  altura: 175,
  sexo: 'Masculino',
  color: 'Morado',
  modo: 'Dia',
};

const coloresDisponibles: { label: ColorAcento; hex: string }[] = [
  { label: 'Morado', hex: '#7C3AED' },
  { label: 'Azul',   hex: '#3B82F6' },
  { label: 'Verde',  hex: '#22C55E' },
  { label: 'Rojo',   hex: '#EF4444' },
];

const sexoOpciones = ['Masculino', 'Femenino', 'Otro'];

const usePerfil = () => {
  const [perfil, setPerfil]           = useState<PerfilData>(defaultPerfil);
  const [campoAbierto, setCampoAbierto] = useState<CampoAbierto>(null);
  const [valorTemp, setValorTemp]     = useState<number | string>(0);

  const abrirSheet = (campo: CampoAbierto) => {
    if (!campo) return;
    if (campo === 'peso')    setValorTemp(perfil.peso);
    if (campo === 'altura')  setValorTemp(perfil.altura);
    if (campo === 'sexo')    setValorTemp(perfil.sexo);
    if (campo === 'color')   setValorTemp(perfil.color);
    setCampoAbierto(campo);
  };

  const confirmar = () => {
    if (!campoAbierto) return;
    setPerfil(prev => ({ ...prev, [campoAbierto]: valorTemp }));
    setCampoAbierto(null);
  };

  const cancelar = () => setCampoAbierto(null);

  const toggleModo = () =>
    setPerfil(prev => ({ ...prev, modo: prev.modo === 'Dia' ? 'Noche' : 'Dia' }));

  return {
    perfil, campoAbierto, valorTemp, setValorTemp,
    abrirSheet, confirmar, cancelar, toggleModo,
    coloresDisponibles, sexoOpciones,
  };
};

export default usePerfil;