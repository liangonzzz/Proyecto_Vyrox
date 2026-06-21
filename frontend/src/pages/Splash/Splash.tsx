import React from "react";
import styles from "./Splash.module.css";
import { useSplash } from "./useSplash";
import logoImg from "../../assets/logos/logoblanco.png";

export default function Splash() {
  const { motivationalPhrase } = useSplash();

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.block} ${styles.b1}`}>
        <img src={logoImg} alt="Vyrox logo" className={styles.logoImg} />
        <span className={styles.logo}>Vyrox</span>
      </div>

      <div className={`${styles.block} ${styles.b2}`}>
        <h1 className={styles.welcome}>Bienvenido</h1>
      </div>

      <div className={`${styles.block} ${styles.b3}`}>
        <p className={styles.phrase}>"{motivationalPhrase}"</p>
      </div>
    </div>
  );
}