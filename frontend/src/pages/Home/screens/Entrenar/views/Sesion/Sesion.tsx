import styles from './Sesion.module.css';

interface SesionProps {
  onTerminarSesion: () => void;
}

const Sesion = ({ onTerminarSesion }: SesionProps) => {
  return (
    <div className={styles.wrapper}>
      <p>Pantalla de Sesión activa (en construcción)</p>
      <button onClick={onTerminarSesion} type="button">Terminar sesión</button>
    </div>
  );
};

export default Sesion;