import useEntrenarNav from './useEntrenarNav';

import Dashboard from './views/Dashboard/Dashboard';
import Ejercicios from './views/Ejercicios/Ejercicios';
import Sesion from './views/Sesion/Sesion';
import Resumen from './views/Resumen/Resumen';

const Entrenar = () => {
  const {
    activeView,
    irAEjerciciosPorMusculos,
    irAEjerciciosPorRutina,
    irASesion,
    irAResumen,
    volverADashboard,
  } = useEntrenarNav();

  switch (activeView) {
    case 'Dashboard':
      return (
        <Dashboard
          onVerEjercicios={irAEjerciciosPorMusculos}
          onAbrirRutina={irAEjerciciosPorRutina}
        />
      );

    case 'Ejercicios':
      return (
        <Ejercicios
          onEmpezarSesion={irASesion}
          onVolver={volverADashboard}
        />
      );

    case 'Sesion':
      return (
        <Sesion
          onTerminarSesion={irAResumen}
        />
      );

    case 'Resumen':
      return (
        <Resumen
          onVolverInicio={volverADashboard}
        />
      );

    default:
      return null;
  }
};

export default Entrenar;