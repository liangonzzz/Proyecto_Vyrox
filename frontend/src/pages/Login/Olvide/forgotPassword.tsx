import React from "react";
import styles from "../Login.module.css";
import { Mail, XCircle } from "lucide-react";
import logoImg from "../../../assets/logos/logoblanco.png";
import { useForgotPassword } from "./useForgotPassword";

export default function ForgotPassword() {
  const { email, setEmail, error, handleSubmit, goToLogin } = useForgotPassword();

  return (
    <div className={styles.wrapper}>

      {/* SECCIÓN 1 — Logo y tagline */}
      <div className={styles.sectionLogo}>
        <div className={styles.logoRow}>
          <img src={logoImg} alt="Vyrox logo" className={styles.logoImg} />
          <span className={styles.logoName}>Vyrox</span>
        </div>
        <p className={styles.tagline}>TRAIN. TRACK. EVOLVE.</p>
      </div>

      {/* SECCIÓN 2 — Título */}
      <div className={styles.sectionHeader}>
        <h1 className={styles.title}>Restablecer contraseña</h1>
        <p className={styles.subtitle}>
          Ingresa tu correo para recibir un enlace de recuperación.
        </p>
      </div>

      {/* SECCIÓN 3 — Campo email */}
      <div className={styles.sectionFields}>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Correo Electronico O Usuario</label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <Mail size={17} strokeWidth={1.8} />
            </span>
            <input
              type="email"
              className={styles.input}
              placeholder="tucorreo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Cuadro de error */}
        {error && (
          <div className={styles.errorBox}>
            <XCircle size={18} color="#c0392b" strokeWidth={1.8} />
            <p className={styles.errorText}>{error}</p>
          </div>
        )}
      </div>

      {/* SECCIÓN 4 — Botón */}
      <div className={styles.sectionAction}>
        <button className={styles.submitButton} onClick={handleSubmit}>
          Enviar enlace de recuperación
        </button>
        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerText}>o</span>
          <span className={styles.dividerLine} />
        </div>
      </div>

      {/* SECCIÓN 5 — Volver + dots */}
      <div className={styles.sectionRegister}>
        <p className={styles.registerText}>
          ¿Recordaste tu contraseña?{" "}
          <span onClick={goToLogin} className={styles.registerLink}>Volver a Iniciar sesión</span>
        </p>
        <div className={styles.dots}>
          <span className={styles.dot} />
          <span className={`${styles.dot} ${styles.dotActive}`} />
          <span className={styles.dot} />
        </div>
      </div>

    </div>
  );
}