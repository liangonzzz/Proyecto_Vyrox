import { useState } from 'react';

export type Screen = 'Rangos' | 'Entrenar' | 'Progreso' | 'Perfil';

export const screenMeta: Record<Screen, { title: string }> = {
  Rangos:   { title: 'Rangos'   },
  Entrenar: { title: 'Entrenar' },
  Progreso: { title: 'Progreso' },
  Perfil:   { title: 'Perfil'   },
};

const useHome = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('Rangos');

  const navigate = (screen: Screen) => setActiveScreen(screen);

  return { activeScreen, navigate };
};

export default useHome;