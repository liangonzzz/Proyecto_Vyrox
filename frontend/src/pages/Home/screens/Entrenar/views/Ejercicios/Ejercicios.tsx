import styles from './Ejercicios.module.css';

interface EjerciciosProps {
  onEmpezarSesion: () => void;
  onVolver: () => void;
}

const Ejercicios = ({ onEmpezarSesion, onVolver }: EjerciciosProps) => {
  return (
    <div className={styles.wrapper}>
      <p>Pantalla de Ejercicios (en construcción)</p>
      <button onClick={onVolver} type="button">Volver</button>
      <button onClick={onEmpezarSesion} type="button">Empezar sesión</button>
    </div>
  );
};

export default Ejercicios;