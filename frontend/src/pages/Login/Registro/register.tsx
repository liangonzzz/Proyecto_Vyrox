import React from "react";
import styles from "../Login.module.css";
import { User, Mail, Lock, Eye, EyeOff, XCircle } from "lucide-react";
import logoImg from "../../../assets/logos/logoblanco.png";
import { useRegister } from "./useRegister";

export default function Register() {
  const {
    name, setName,
    email, setEmail,
    password, setPassword,
    confirm, setConfirm,
    showPassword, setShowPassword,
    showConfirm, setShowConfirm,
    validations,
    error,
    handleSubmit,
    goToLogin,
  } = useRegister();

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
        <h1 className={styles.title}>Registro de usuario</h1>
        <p className={styles.subtitle}>
          Por favor, completa los siguientes datos para crear tu cuenta.
        </p>
      </div>

      {/* SECCIÓN 3 — Campos */}
      <div className={styles.sectionFields}>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Nombre</label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <User size={17} strokeWidth={1.8} />
            </span>
            <input
              type="text"
              className={styles.input}
              placeholder="Ingresa tu nombre completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Correo</label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <Mail size={17} strokeWidth={1.8} />
            </span>
            <input
              type="email"
              className={styles.input}
              placeholder="Ingresa tu correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Contraseña</label>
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

          {/* Indicadores de validación */}
          <div className={styles.validations}>
            <span className={validations.minLength ? styles.valid : styles.invalid}>✓ Min 8 caracteres</span>
            <span className={validations.uppercase ? styles.valid : styles.invalid}>✓ Mayúscula</span>
            <span className={validations.lowercase ? styles.valid : styles.invalid}>✓ Minúscula</span>
            <span className={validations.number ? styles.valid : styles.invalid}>✓ Número</span>
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Confirmar contraseña</label>
          <div className={styles.inputWrapper}>
            <span className={styles.inputIcon}>
              <Lock size={17} strokeWidth={1.8} />
            </span>
            <input
              type={showConfirm ? "text" : "password"}
              className={styles.input}
              placeholder="Ingresa nuevamente la contraseña"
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
          Registrarse
        </button>
        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerText}>o</span>
          <span className={styles.dividerLine} />
        </div>
      </div>

      {/* SECCIÓN 5 — Login + dots */}
      <div className={styles.sectionRegister}>
        <p className={styles.registerText}>
          ¿Ya estas registrado?{" "}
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