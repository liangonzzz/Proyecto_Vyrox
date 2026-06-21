import { type ReactElement, useState } from 'react';
import { ChevronRight, Camera, Plus } from 'lucide-react';
import styles from './Progreso.module.css';
import useProgreso from './useProgreso';
import InsigniasSheet from '../../../../components/Insignias/InsigniasSheet';

const DIAS_SEMANA = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

const Progreso = (): ReactElement => {
  const { racha, mes, diasMes, primerDiaSemana, fotos, musculos, insignias, hoy, fuego } = useProgreso();
  const [insigniasAbiertas, setInsigniasAbiertas] = useState(false);
  const insigniasGanadas = insignias.filter(i => i.ganada);
  const topMusculos = [...musculos].sort((a, b) => b.sesiones - a.sesiones).slice(0, 3);

  return (
    <div className={styles.wrapper}>

      {/* Racha */}
       <div className={`${styles.rachaCard} ${racha === 0 ? styles.rachaCardApagada : ''}`}>
        <img src={fuego} alt="fuego" className={styles.rachaIcono} />
        <div className={styles.rachaTexto}>
            <p className={styles.rachaTitulo}>
            {racha === 0 ? 'Sin racha activa' : `${racha} días seguidos`}
            </p>
            <p className={styles.rachaSubtitulo}>
            {racha === 0 ? 'Entrena hoy para empezar' : 'Racha actual'}
            </p>
        </div>
      </div>

      {/* Calendario */}
      <div className={styles.card}>
        <p className={styles.cardLabel}>{mes}</p>
        <div className={styles.semanaHeader}>
          {DIAS_SEMANA.map(d => (
            <span key={d} className={styles.diaSemana}>{d}</span>
          ))}
        </div>
        <div className={styles.calGrid}>
          {Array.from({ length: primerDiaSemana }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {diasMes.map(({ dia, entrenado }) => (
            <div
              key={dia}
              className={`
                ${styles.calDia}
                ${entrenado ? styles.calDiaEntrenado : ''}
                ${dia === hoy ? styles.calDiaHoy : ''}
                ${entrenado && dia === hoy ? styles.calDiaEntrenadoHoy : ''}
              `}
            >
              {dia}
            </div>
          ))}
        </div>
      </div>

      {/* Fotos del progreso */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <p className={styles.sectionTitle}>Fotos del progreso</p>
        </div>
        <div className={styles.fotosGrid}>
          {fotos.map(f => (
            <div key={f.id} className={styles.fotoSlot}>
              <Camera size={22} color="#C4C4C4" />
            </div>
          ))}
          <div className={`${styles.fotoSlot} ${styles.fotoAdd}`}>
            <Plus size={22} color="#C4C4C4" />
          </div>
        </div>
      </div>

      {/* Mejores músculos */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <p className={styles.sectionTitle}>Tus mejores músculos</p>
        </div>
        <div className={styles.musculosGrid}>
          {topMusculos.map((m, i) => (
            <div key={m.nombre} className={styles.musculoCard}>
                <span className={styles.musculoPos}>#{i + 1}</span>
                <img src={m.imagen} alt={m.nombre} className={styles.musculoImg} />
                <span className={styles.musculoNombre}>{m.nombre}</span>
                <span className={styles.musculoSesiones}>{m.sesiones} ses.</span>
            </div>
         ))}
        </div>
      </div>

      {/* Insignias */}
        <div className={styles.card}>
        <div className={styles.insigniasHeader} onClick={() => setInsigniasAbiertas(true)}>
            <p className={styles.sectionTitle}>Insignias</p>
            <ChevronRight size={18} color="#9CA3AF" />
        </div>

        {insigniasGanadas.length === 0 ? (
            <div className={styles.insigniasVacio}>
            <img src="/src/assets/images/insignias/sinsi.png" alt="sin insignias" className={styles.insigniasVacioImg} />
            <p className={styles.insigniasVacioTexto}>Aún no has ganado insignias</p>
            </div>
        ) : (
            <div className={styles.insigniasGrid}>
            {insigniasGanadas.slice(-3).map(ins => (
                <div key={ins.id} className={styles.insigniaCard}>
                <img src={ins.imagen} alt={ins.nombre} className={styles.insigniaImg} />
                <span className={styles.insigniaNombre}>{ins.nombre}</span>
                </div>
            ))}
            </div>
        )}
        </div>

      {/* Bottom sheet insignias */}
      {insigniasAbiertas && (
        <InsigniasSheet
          insignias={insignias}
          onClose={() => setInsigniasAbiertas(false)}
        />
      )}

    </div>
  );
};

export default Progreso;