import React from "react";
import styles from "../Login.module.css";
import { Mail, Lock, Eye, EyeOff, XCircle } from "lucide-react";
import logoImg from "../../../assets/logos/logoblanco.png";
import { useLogin } from "./useLogin";

export default function Login() {
  const {
    email, setEmail,
    password, setPassword,
    showPassword, setShowPassword,
    error,
    handleSubmit,
    goToForgotPassword,
    goToRegister,
  } = useLogin();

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

      {/* SECCIÓN 2 — Bienvenido */}
      <div className={styles.sectionHeader}>
        <h1 className={styles.title}>Bienvenido</h1>
        <p className={styles.subtitle}>Inicia sesión para continuar</p>
      </div>

      {/* SECCIÓN 3 — Campos */}
      <div className={styles.sectionFields}>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Correo Electronico o Usuario</label>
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
        </div>

        {/* Cuadro de error */}
        {error && (
          <div className={styles.errorBox}>
            <XCircle size={18} color="#c0392b" strokeWidth={1.8} />
            <p className={styles.errorText}>{error}</p>
          </div>
        )}
      </div>

      {/* SECCIÓN 4 — Botón + olvidé */}
      <div className={styles.sectionAction}>
        <div className={styles.forgotRow}>
          <span onClick={goToForgotPassword} className={styles.forgotLink}>
            ¿Olvidaste tu contraseña?
          </span>
        </div>
        <button className={styles.submitButton} onClick={handleSubmit}>
          Ingresar
        </button>
        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerText}>o</span>
          <span className={styles.dividerLine} />
        </div>
      </div>

      {/* SECCIÓN 5 — Registro + dots */}
      <div className={styles.sectionRegister}>
        <p className={styles.registerText}>
          ¿No tienes cuenta?{" "}
          <span onClick={goToRegister} className={styles.registerLink}>Regístrate</span>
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