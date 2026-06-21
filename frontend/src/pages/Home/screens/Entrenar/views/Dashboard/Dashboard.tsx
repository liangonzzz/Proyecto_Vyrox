import { ArrowRight, Dumbbell, ChevronRight } from 'lucide-react';
import styles from './Dashboard.module.css';
import useDashboard from './useDashboard';
import type { Musculo, RutinaGuardada } from './useDashboard';

interface DashboardProps {
  onVerEjercicios: (musculos: Musculo[]) => void;
  onAbrirRutina: (rutina: RutinaGuardada) => void;
}

const Dashboard = ({ onVerEjercicios, onAbrirRutina }: DashboardProps) => {
  const {
    musculos,
    musculosSeleccionados,
    toggleMusculo,
    verEjercicios,
    rutinas,
    abrirRutina,
    historial,
  } = useDashboard({ onVerEjercicios, onAbrirRutina });

  const haySeleccion = musculosSeleccionados.length > 0;

  return (
    <div className={styles.wrapper}>


      {/* ── Selector de músculos ── */}
      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Qué vas a entrenar hoy</h2>

        <div className={styles.chipsGrid}>
          {musculos.map((musculo) => {
            const seleccionado = musculosSeleccionados.includes(musculo);
            return (
              <button
                key={musculo}
                className={`${styles.chip} ${seleccionado ? styles.chipActive : ''}`}
                onClick={() => toggleMusculo(musculo)}
                type="button"
              >
                {musculo}
              </button>
            );
          })}
        </div>

        <button
          className={styles.ctaButton}
          onClick={verEjercicios}
          disabled={!haySeleccion}
          type="button"
        >
          Ver ejercicios
          <ArrowRight size={18} />
        </button>
      </section>

      {/* ── Rutinas guardadas ── */}
      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Mis rutinas guardadas</h2>

        <div className={styles.rutinaList}>
          {rutinas.map((rutina) => (
            <button
              key={rutina.id}
              className={styles.rutinaItem}
              onClick={() => abrirRutina(rutina)}
              type="button"
            >
              <span className={styles.rutinaIcon}>
                <Dumbbell size={18} />
              </span>
              <span className={styles.rutinaInfo}>
                <span className={styles.rutinaNombre}>{rutina.nombre}</span>
                <span className={styles.rutinaMeta}>
                  {rutina.cantidadEjercicios} ejercicios
                </span>
              </span>
              <ChevronRight size={18} className={styles.rutinaChevron} />
            </button>
          ))}
        </div>
      </section>

      {/* ── Historial reciente ── */}
      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Historial reciente</h2>

        <div className={styles.statsRow}>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Sesiones este mes</span>
            <span className={styles.statValue}>{historial.sesionesEsteMes}</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Duración prom.</span>
            <span className={styles.statValue}>{historial.duracionPromedioMin} min</span>
          </div>
        </div>

        <div className={styles.historialList}>
          {historial.ultimasSesiones.map((sesion) => (
            <div key={sesion.id} className={styles.historialItem}>
              <span className={styles.historialInfo}>
                <span className={styles.historialNombre}>{sesion.nombre}</span>
                <span className={styles.historialFecha}>{sesion.fecha}</span>
              </span>
              <span className={styles.historialDuracion}>{sesion.duracionMin} min</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Dashboard;