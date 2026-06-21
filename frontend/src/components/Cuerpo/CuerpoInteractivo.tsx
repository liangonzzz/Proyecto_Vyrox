import { type ReactElement } from 'react';
import Model from 'react-body-highlighter';
import type { Rango, MusculoRanking } from '../../pages/Home/screens/Rangos/useRangos';
import useCuerpo from './useCuerpo';
import styles from './CuerpoInteractivo.module.css';

interface Props {
  rangoActual: Rango;
  musculosRanking: MusculoRanking[];
}

const CuerpoInteractivo = ({ rangoActual, musculosRanking }: Props): ReactElement => {
  const { bodyData, musculoSeleccionado, handleClick } = useCuerpo(musculosRanking, rangoActual);

  return (
    <div className={styles.card}>

      {/* Dos modelos lado a lado */}
      <div className={styles.modelos}>
        <div className={styles.modeloItem}>
          <Model
            data={bodyData}
            type="anterior"
            onClick={handleClick}
            highlightedColors={[rangoActual.color]}
            bodyColor="#E5E7EB"
            style={{ width: '100%' }}
            svgStyle={{ height: '220px' }}
          />
          <span className={styles.modeloLabel}>Frente</span>
        </div>

        <div className={styles.modeloItem}>
          <Model
            data={bodyData}
            type="posterior"
            onClick={handleClick}
            highlightedColors={[rangoActual.color]}
            bodyColor="#E5E7EB"
            style={{ width: '100%' }}
            svgStyle={{ height: '220px' }}
          />
          <span className={styles.modeloLabel}>Espalda</span>
        </div>
      </div>

      {/* Card detalle músculo seleccionado */}
      {musculoSeleccionado ? (
        <div className={styles.detalleCard}>
          <div className={styles.detalleHeader}>
            <span className={styles.detalleNombre}>{musculoSeleccionado.nombre}</span>
            <span className={styles.detalleRango} style={{ color: musculoSeleccionado.color }}>
              {musculoSeleccionado.rango}
            </span>
          </div>

          {musculoSeleccionado.subMusculos && musculoSeleccionado.subMusculos.length > 0 && (
            <div className={styles.subList}>
              {musculoSeleccionado.subMusculos.map(sub => (
                <div key={sub.nombre} className={styles.subItem}>
                  <span className={styles.subNombre}>{sub.nombre}</span>
                  <span className={styles.subRango} style={{ color: musculoSeleccionado.color }}>
                    {sub.rango}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <p className={styles.hint}>Toca un músculo para ver tu rango</p>
      )}

    </div>
  );
};

export default CuerpoInteractivo;