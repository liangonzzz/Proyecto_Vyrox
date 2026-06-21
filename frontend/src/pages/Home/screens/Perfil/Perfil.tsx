import { type ReactElement, useRef, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import styles from './Perfil.module.css';
import usePerfil from './usePerfil';

const colorHexMap: Record<string, string> = {
  Morado: '#7C3AED',
  Azul:   '#3B82F6',
  Verde:  '#22C55E',
  Rojo:   '#EF4444',
};

// ── Ruleta ──────────────────────────────────────────────
const Ruleta = ({
  value, onChange, min, max, unit, acento,
}: {
  value: number; onChange: (v: number) => void;
  min: number; max: number; unit: string; acento: string;
}) => {
  const startX      = useRef(0);
  const startVal    = useRef(value);
  const isDragging  = useRef(false);
  const [editando, setEditando] = useState(false);
  const [inputVal, setInputVal] = useState('');

  const clamp = (v: number) =>
    Math.round(Math.min(max, Math.max(min, v)) * 10) / 10;

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current     = e.touches[0].clientX;
    startVal.current   = value;
    isDragging.current = true;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const dx    = startX.current - e.touches[0].clientX;
    const delta = (dx / 6) * 0.1;
    onChange(clamp(startVal.current + delta));
  };

  const onTouchEnd = () => { isDragging.current = false; };

  const abrirInput = () => {
    setInputVal(value.toFixed(1));
    setEditando(true);
  };

  const confirmarInput = () => {
    const parsed = parseFloat(inputVal);
    if (!isNaN(parsed)) onChange(clamp(parsed));
    setEditando(false);
  };

  const totalTicks = 51;
  const half       = Math.floor(totalTicks / 2);
  const center     = Math.round(value * 10) / 10;
  const ticks      = Array.from({ length: totalTicks }, (_, i) =>
    Math.round((center - half * 0.1 + i * 0.1) * 10) / 10
  );

  return (
    <div className={styles.ruletaWrap}>
      <div className={styles.ruletaDisplay} onClick={!editando ? abrirInput : undefined}>
        {editando ? (
          <input
            className={styles.ruletaInput}
            style={{ borderBottomColor: acento }}
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onBlur={confirmarInput}
            onKeyDown={e => e.key === 'Enter' && confirmarInput()}
            autoFocus
            inputMode="decimal"
          />
        ) : (
          <span className={styles.ruletaVal}>{value.toFixed(1)}</span>
        )}
        <span className={styles.ruletaUnit}>{unit}</span>
      </div>

      <div
        className={styles.ruletaTrack}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className={styles.ruletaCursor} style={{ background: acento }} />
        {ticks.map((t, i) => {
          const esCentro = Math.round(t * 10) === Math.round(center * 10);
          const esCinco  = Math.round(t * 10) % 50 === 0;
          const esEntero = Math.round(t * 10) % 10 === 0;
          return (
            <div key={i} className={styles.ruletaTick}>
              <div
                className={styles.ruletaLine}
                style={{
                  height:     esCinco ? 28 : esEntero ? 18 : 10,
                  background: esCentro ? acento : '#D1D5DB',
                  width:      esCentro ? 2 : 1.5,
                  opacity:    esCentro ? 1 : 0.6,
                }}
              />
              {esCinco && <span className={styles.ruletaNum}>{Math.round(t)}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ── Perfil ──────────────────────────────────────────────
const Perfil = (): ReactElement => {
  const {
    perfil, campoAbierto, valorTemp, setValorTemp,
    abrirSheet, confirmar, cancelar, toggleModo,
    coloresDisponibles, sexoOpciones,
  } = usePerfil();

  const acento = colorHexMap[perfil.color];

  return (
    <div className={styles.wrapper}>

      {/* Avatar */}
      <div className={styles.avatarSection}>
        <div className={styles.avatarCircle} style={{ background: acento }}>
          {perfil.avatar}
        </div>
        <p className={styles.nombre}>{perfil.nombre}</p>
        <p className={styles.username}>{perfil.username}</p>
      </div>

      {/* Stats */}
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{perfil.sesiones}</span>
          <span className={styles.statLabel}>Sesiones</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{perfil.racha}</span>
          <span className={styles.statLabel}>Racha</span>
        </div>
        <div className={styles.statItem}>
          <img
            src={perfil.rangoImagen}
            alt="rango"
            className={styles.statRangoImg}
          />
          <span className={styles.statLabel}>Rango</span>
        </div>
      </div>

      {/* Info */}
      <div className={styles.infoList}>

        <div className={styles.infoRow} onClick={() => abrirSheet('peso')}>
          <span className={styles.infoLabel}>Peso</span>
          <span className={styles.infoValue}>{perfil.peso} kg</span>
        </div>

        <div className={styles.infoRow} onClick={() => abrirSheet('altura')}>
          <span className={styles.infoLabel}>Altura</span>
          <span className={styles.infoValue}>{perfil.altura} cm</span>
        </div>

        <div className={styles.infoRow} onClick={() => abrirSheet('sexo')}>
          <span className={styles.infoLabel}>Sexo</span>
          <span className={styles.infoValue}>{perfil.sexo}</span>
        </div>

        <div className={styles.infoRow} onClick={() => abrirSheet('color')}>
          <span className={styles.infoLabel}>Color</span>
          <span className={styles.infoValue}>
            <span className={styles.colorDot} style={{ background: acento }} />
            {perfil.color}
          </span>
        </div>

        <div className={styles.infoRow} onClick={toggleModo}>
          <span className={styles.infoLabel}>Modo</span>
          <span className={styles.infoValue}>
            {perfil.modo === 'Dia'
              ? <Sun size={16} strokeWidth={1.5} color="#F59E0B" />
              : <Moon size={16} strokeWidth={1.5} color="#6366F1" />}
            {perfil.modo}
          </span>
        </div>

      </div>

      {/* Bottom Sheet */}
      {campoAbierto && (
        <div className={styles.overlay} onClick={cancelar}>
          <div className={styles.sheet} onClick={e => e.stopPropagation()}>

            <div className={styles.sheetHandle} />

            <p className={styles.sheetTitle}>
              {campoAbierto === 'peso'   && 'Peso'}
              {campoAbierto === 'altura' && 'Altura'}
              {campoAbierto === 'sexo'   && 'Sexo'}
              {campoAbierto === 'color'  && 'Color de acento'}
            </p>

            {(campoAbierto === 'peso' || campoAbierto === 'altura') && (
              <Ruleta
                value={valorTemp as number}
                onChange={v => setValorTemp(v)}
                min={campoAbierto === 'peso' ? 30 : 100}
                max={campoAbierto === 'peso' ? 200 : 250}
                unit={campoAbierto === 'peso' ? 'kg' : 'cm'}
                acento={acento}
              />
            )}

            {campoAbierto === 'sexo' && (
              <div className={styles.opcionesList}>
                {sexoOpciones.map(op => (
                  <div
                    key={op}
                    className={`${styles.opcionItem} ${valorTemp === op ? styles.opcionActive : ''}`}
                    style={valorTemp === op ? { background: `${acento}18`, color: acento } : {}}
                    onClick={() => setValorTemp(op)}
                  >
                    <span>{op}</span>
                    {valorTemp === op && <span className={styles.check} style={{ color: acento }}>✓</span>}
                  </div>
                ))}
              </div>
            )}

            {campoAbierto === 'color' && (
              <div className={styles.opcionesList}>
                {coloresDisponibles.map(c => (
                  <div
                    key={c.label}
                    className={`${styles.opcionItem} ${valorTemp === c.label ? styles.opcionActive : ''}`}
                    style={valorTemp === c.label ? { background: `${c.hex}18` } : {}}
                    onClick={() => setValorTemp(c.label)}
                  >
                    <span className={styles.colorCircle} style={{ background: c.hex }} />
                    <span style={valorTemp === c.label ? { color: c.hex, fontWeight: 600 } : {}}>
                      {c.label}
                    </span>
                    {valorTemp === c.label && (
                      <span className={styles.check} style={{ color: c.hex }}>✓</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            <button
              className={styles.btnConfirmar}
              style={{ background: acento }}
              onClick={confirmar}
            >
              Confirmar
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default Perfil;