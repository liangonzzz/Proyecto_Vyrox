import React from "react";
import styles from "../Login.module.css";
import { Lock, Eye, EyeOff, XCircle } from "lucide-react";
import logoImg from "../../../assets/logos/logoblanco.png";
import { useChangePassword } from "./useChangePassword";

export default function ChangePassword() {
  const {
    password, setPassword,
    confirm, setConfirm,
    showPassword, setShowPassword,
    showConfirm, setShowConfirm,
    validations,
    error,
    handleSubmit,
    goToLogin,
  } = useChangePassword();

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
        <h1 className={styles.title}>Cambiar contraseña</h1>
        <p className={styles.subtitle}>
          Por favor, ingresa tu nueva contraseña y confírmala.
        </p>
      </div>

      {/* SECCIÓN 3 — Campos */}
      <div className={styles.sectionFields}>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Nueva contraseña</label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <Lock size={17} strokeWidth={1.8} />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              className={styles.input}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className={styles.eyeButton}
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <Eye size={18} strokeWidth={1.8} /> : <EyeOff size={18} strokeWidth={1.8} />}
            </button>
          </div>

          <div className={styles.validations}>
            <span className={validations.minLength ? styles.valid : styles.invalid}>✓ Min 8 caracteres</span>
            <span className={validations.uppercase ? styles.valid : styles.invalid}>✓ Mayúscula</span>
            <span className={validations.lowercase ? styles.valid : styles.invalid}>✓ Minúscula</span>
            <span className={validations.number ? styles.valid : styles.invalid}>✓ Número</span>
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Confirme la nueva contraseña</label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <Lock size={17} strokeWidth={1.8} />
            </span>
            <input
              type={showConfirm ? "text" : "password"}
              className={styles.input}
              placeholder="Confirme la contraseña"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
            <button
              type="button"
              className={styles.eyeButton}
              onClick={() => setShowConfirm(!showConfirm)}
              aria-label="Toggle confirm visibility"
            >
              {showConfirm ? <Eye size={18} strokeWidth={1.8} /> : <EyeOff size={18} strokeWidth={1.8} />}
            </button>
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
          Actualizar contraseña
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