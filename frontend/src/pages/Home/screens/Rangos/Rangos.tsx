import { type ReactElement, useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';
import styles from './Rangos.module.css';
import useRangos from './useRangos';
import CuerpoInteractivo from '../../../../components/Cuerpo/CuerpoInteractivo';

const Rangos = (): ReactElement => {
  const { rangoActual, siguienteRango, circulosLlenos, CIRCULOS_POR_RANGO, musculosRanking } = useRangos();
  const [expandidos, setExpandidos] = useState<string[]>([]);

  const toggleExpand = (nombre: string) => {
    setExpandidos(prev =>
      prev.includes(nombre) ? prev.filter(n => n !== nombre) : [...prev, nombre]
    );
  };

  return (
    <div className={styles.wrapper}>

      {/* Card rango */}
        <div className={styles.card}>
            <div className={styles.rangoCardTop}>
                <div className={styles.rangoTexto}>
                <p className={styles.rangoLabel}>
                    RANGO PREDICIDO <Info size={12} color="#9CA3AF" />
                </p>
                <p className={styles.rangoNombre}>{rangoActual.nombre}</p>
                <p className={styles.rangoDesc}>
                    {siguienteRango
                    ? `Completa más sesiones para alcanzar ${siguienteRango.nombre}`
                    : 'Completa al menos un ejercicio'}
                </p>
                </div>
                <img
                src={rangoActual.imagen}
                alt={rangoActual.nombre}
                className={styles.rangoImg}
                />
            </div>

            <div className={styles.circulos}>
                {Array.from({ length: CIRCULOS_POR_RANGO }).map((_, i) => (
                <div
                    key={i}
                    className={styles.circulo}
                    style={{
                    background:  i < circulosLlenos ? rangoActual.color : 'transparent',
                    borderColor: i < circulosLlenos ? rangoActual.color : '#E5E7EB',
                    }}
                />
                ))}
            </div>
            </div>

      {/* Card cuerpo */}
      <CuerpoInteractivo rangoActual={rangoActual} musculosRanking={musculosRanking} />

      {/* Card ranking */}
      <div className={styles.card}>
        <p className={styles.rankingTitulo}>Rankings Musculares</p>
        <div className={styles.rankingList}>
          {musculosRanking.map(m => (
            <div key={m.nombre}>
              <div
                className={styles.rankingItem}
                onClick={() => m.expandible && toggleExpand(m.nombre)}
              >
                <img src={m.imagen} alt={m.nombre} className={styles.rankingImg} />
                <div className={styles.rankingInfo}>
                  <span className={styles.rankingNombre}>{m.nombre}</span>
                  <span className={styles.rankingRango} style={{ color: rangoActual.color }}>
                    {m.rango}
                  </span>
                </div>
                <span style={{ visibility: m.expandible ? 'visible' : 'hidden' }}>
                  {expandidos.includes(m.nombre)
                    ? <ChevronUp size={16} color="#9CA3AF" />
                    : <ChevronDown size={16} color="#9CA3AF" />}
                </span>
              </div>

              {m.expandible && expandidos.includes(m.nombre) && m.subMusculos && (
                <div className={styles.subList}>
                  {m.subMusculos.map(sub => (
                    <div key={sub.nombre} className={styles.subItem}>
                      <span className={styles.subNombre}>{sub.nombre}</span>
                      <span className={styles.subRango} style={{ color: rangoActual.color }}>
                        {sub.rango}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Rangos;