import styles from './Resumen.module.css';

interface ResumenProps {
  onVolverInicio: () => void;
}

const Resumen = ({ onVolverInicio }: ResumenProps) => {
  return (
    <div className={styles.wrapper}>
      <p>Pantalla de Resumen (en construcción)</p>
      <button onClick={onVolverInicio} type="button">Volver al inicio</button>
    </div>
  );
};

export default Resumen;