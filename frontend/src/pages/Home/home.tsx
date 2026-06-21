import { type ReactElement } from 'react';
import { Hexagon, BicepsFlexed, TrendingUp, UserRound } from 'lucide-react';
import styles from './Home.module.css';
import logoImg from '../../assets/logos/logoblanco.png';
import useHome from './useHome';
import type { Screen } from './useHome';

// Screens
import Rangos from './screens/Rangos/Rangos';
import Entrenar from './screens/Entrenar/Entrenar';
import Progreso from './screens/Progreso/Progreso';
import Perfil from './screens/Perfil/Perfil';

const screenComponents: Record<Screen, ReactElement> = {
  Rangos:   <Rangos />,
  Entrenar: <Entrenar />,
  Progreso: <Progreso />,
  Perfil:   <Perfil />,
};



const Home = () => {
  const { activeScreen, navigate } = useHome();
  

  const navItems: { screen: Screen; icon: ReactElement; label: string }[] = [
    { screen: 'Rangos',   icon: <Hexagon size={16} />,    label: 'Rangos'   },
    { screen: 'Entrenar', icon: <BicepsFlexed size={16} />, label: 'Entrenar' },
    { screen: 'Progreso', icon: <TrendingUp size={16} />, label: 'Progreso' },
    { screen: 'Perfil',   icon: <UserRound size={16} />,  label: 'Perfil'   },
  ];

  return (
    <div className={styles.wrapper}>

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <div className={styles.sectionLogo}>
            <div className={styles.logoRow}>
              <img src={logoImg} alt="Vyrox logo" className={styles.logoImg} />
              <span className={styles.logoName}>Vyrox</span>
            </div>
          </div>
          <div className={styles.avatar}>L</div>
        </div>

        <div className={styles.screenLabel}>
          <span className={styles.screenLabelName}>{activeScreen}</span>
        </div>
      </header>

      {/* ── Contenido activo ── */}
      <main className={styles.content}>
        {screenComponents[activeScreen]}
      </main>

      {/* ── Bottom navbar ── */}
      <nav className={styles.navbar}>
        {navItems.map(({ screen, icon, label }) => (
          <button
            key={screen}
            className={`${styles.navItem} ${activeScreen === screen ? styles.navItemActive : ''}`}
            onClick={() => navigate(screen)}
          >
            <span className={styles.navIcon}>{icon}</span>
            <span className={styles.navLabel}>{label}</span>
          </button>
        ))}
      </nav>

    </div>
  );
};

export default Home;