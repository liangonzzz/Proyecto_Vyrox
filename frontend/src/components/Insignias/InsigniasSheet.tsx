import type { ReactElement } from 'react';
import type { Insignia } from './insigniasData';
import styles from './InsigniasSheet.module.css';

interface Props {
  insignias: Insignia[];
  onClose: () => void;
}

const InsigniasSheet = ({ insignias, onClose }: Props): ReactElement => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.sheet} onClick={e => e.stopPropagation()}>
        <div className={styles.handle} />
        <p className={styles.titulo}>Insignias</p>
        <div className={styles.grid}>
          {insignias.map(ins => (
            <div key={ins.id} className={`${styles.card} ${!ins.ganada ? styles.bloqueada : ''}`}>
                <img src={ins.imagen} alt={ins.nombre} className={styles.imagen} />
                <span className={styles.nombre}>{ins.nombre}</span>
                <span className={styles.descripcion}>
                    {ins.ganada ? ins.descripcion : ins.comoLograr}
                </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsigniasSheet;