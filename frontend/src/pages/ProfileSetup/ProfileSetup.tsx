import React from "react";
import styles from "./ProfileSetup.module.css";
import { useProfileSetup } from "./useProfileSetup";
import { BicepsFlexed, User } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { Sun, Moon, Flame, Dumbbell} from "lucide-react";
import { IconFaceId, IconHeartbeat, IconSparkles } from "@tabler/icons-react";


export default function ProfileSetup() {
  const hook = useProfileSetup();

  return (
    <div className={`${styles.wrapper} ${hook.theme === "dark" ? styles.dark : ""}`}>

      <div className={styles.topRow}>
        <button className={styles.backBtn} onClick={hook.goBack} disabled={hook.step === 0}>←</button>
        <div className={styles.progBg}>
          <div className={styles.progFill} style={{ width: `${((hook.step + 1) / hook.totalSteps) * 100}%` }} />
        </div>
      </div>

      <p className={styles.stepLabel}>PASO {hook.step + 1} DE {hook.totalSteps}</p>

        {hook.step === 0 && (
            <div className={styles.stepContent}>
              <h2 className={styles.stepTitle}>Tu foto y nombre <IconFaceId size={22} strokeWidth={1.5} style={{ marginLeft: "6px", verticalAlign: "middle" }} /></h2>
              
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                ref={hook.fileInputRef}
                onChange={hook.handlePhotoChange}
              />
              <div className={styles.photoCircle} onClick={hook.openFilePicker}>
                {hook.photoPreview ? (
                  <img src={hook.photoPreview} alt="foto" className={styles.photoImg} />
                ) : (
                  <User size={36} strokeWidth={1.5} color="#aaa" />
                )}
                <div className={styles.photoBadge}>+</div>
              </div>
              <p className={styles.photoHint}>Toca para subir tu foto</p>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>NOMBRE COMPLETO</label>
                <input
                  className={styles.fieldInput}
                  value={hook.name}
                  onChange={(e) => hook.setName(e.target.value)}
                  onFocus={hook.handleNameFocus}
                />
                {hook.showNameWarning && (
                  <p className={styles.warningText}>
                    <FontAwesomeIcon icon={faCircleExclamation} /> ¿Seguro que quieres cambiar tu nombre?
                  </p>
                )}
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>NOMBRE DE USUARIO</label>
                <input
                  className={styles.fieldInput}
                  placeholder="Escribe tu nombre de usuario"
                  value={hook.username}
                  onChange={(e) => hook.setUsername(e.target.value)}
                />
              </div>
            </div>
          )}

      {hook.step === 1 && (
        <div className={styles.stepContent}>
          <h2 className={styles.stepTitle}>Datos físicos <IconHeartbeat size={22} strokeWidth={1.5} color="#888" style={{ marginLeft: "6px", verticalAlign: "middle" }} /></h2>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>SEXO</label>
            <div className={styles.sexRow}>
              <button className={`${styles.sexBtn} ${hook.sex === "M" ? styles.active : ""}`} onClick={() => hook.setSex("M")}>Masculino</button>
              <button className={`${styles.sexBtn} ${hook.sex === "F" ? styles.active : ""}`} onClick={() => hook.setSex("F")}>Femenino</button>
              <button className={`${styles.sexBtn} ${hook.sex === "O" ? styles.active : ""}`} onClick={() => hook.setSex("O")}>Otro</button>
            </div>
          </div>
          <div className={styles.row2}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>PESO (kg)</label>
              <input className={styles.fieldInput} placeholder="Escribe tu peso" value={hook.weight} onChange={(e) => hook.setWeight(e.target.value)} />
            </div>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>ALTURA (cm)</label>
              <input className={styles.fieldInput} placeholder="Escribe tu altura" value={hook.height} onChange={(e) => hook.setHeight(e.target.value)} />
            </div>
          </div>
          <p className={styles.optText}>* Estos datos son opcionales</p>
        </div>
      )}

      {hook.step === 2 && (
        <div className={styles.stepContent}>
          <h2 className={styles.stepTitle}>Tu estilo <IconSparkles size={22} strokeWidth={1.5} color="#888" style={{ marginLeft: "6px", verticalAlign: "middle" }} /></h2>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>MODO</label>
            <div className={styles.themeRow}>
              <button className={`${styles.themeBtn} ${hook.theme === "light" ? styles.active : ""}`} onClick={() => hook.setTheme("light")}>
                <Sun size={22} strokeWidth={1.5} />
                Día
              </button>
              <button className={`${styles.themeBtn} ${hook.theme === "dark" ? styles.active : ""}`} onClick={() => hook.setTheme("dark")}>
                <Moon size={22} strokeWidth={1.5} />
                Noche
              </button>
            </div>
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>COLOR DE ACENTO</label>
            <div className={styles.colorsGrid}>
              {hook.colors.map((c) => (
                <div
                  key={c}
                  className={`${styles.colorDot} ${hook.selectedColor === c ? styles.selectedColor : ""}`}
                  style={{ background: c }}
                  onClick={() => hook.setSelectedColor(c)}
                />
              ))}
            </div>
          </div>
          <div className={styles.previewBox}>
            <p className={styles.previewLabel}>VISTA PREVIA</p>
            <div className={styles.miniApp} style={{ background: hook.theme === "dark" ? "#111" : "#fff" }}>
              <div className={styles.miniHeader} style={{ background: hook.theme === "dark" ? "#1a1a1a" : "#f5f5f5" }}>
                <div className={styles.miniDot} style={{ background: hook.selectedColor }} />
              </div>
              <div className={styles.miniBody}>
                <div className={styles.miniBar} style={{ background: hook.selectedColor }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {hook.step === 3 && (
        <div className={styles.stepContent}>
          <h2 className={styles.stepTitle}>Tu compromiso <Dumbbell size={22} strokeWidth={1.5} color="#888" style={{ marginLeft: "6px", verticalAlign: "middle" }} /></h2>
          <div className={styles.contractBox}>
            <p className={styles.contractText}>"Me comprometo a ser constante, a respetar mi proceso y a dar lo mejor de mí cada vez que entre a entrenar. Este es mi pacto conmigo mismo."</p>
          </div>
          <div className={styles.checkRow}>
            <div className={styles.checkBox} onClick={hook.toggleChecked}>
              {hook.checked ? "✓" : ""}
            </div>
            <p className={styles.checkLabel}>Acepto este compromiso</p>
          </div>
          {hook.checked && (
            <div className={styles.signArea}>
              <p className={styles.signHint}>Firma con tu dedo para sellar tu compromiso</p>
              <canvas
                ref={hook.canvasRef}
                className={styles.signCanvas}
                width={304}
                height={120}
              />
              <button className={styles.signClear} onClick={hook.clearCanvas}>Borrar</button>
            </div>
          )}
        </div>
      )}

      {hook.error && (
          <div className={styles.errorBox}>
            <FontAwesomeIcon icon={faCircleExclamation} color="#d61709" />
            <p className={styles.errorText}>{hook.error}</p>
          </div>
        )}

        {hook.reminder && (
          <div className={styles.reminderBox}>
            <FontAwesomeIcon icon={faCircleExclamation} color="#e9a106" />
            <p className={styles.reminderText}>{hook.reminder}</p>
          </div>
        )}

      <button className={styles.nextBtn} onClick={hook.goNext}>
        {hook.step === hook.totalSteps - 1 ? (
          <>Entrar a Vyrox <Flame size={18} strokeWidth={1.5} color="#EF4444" style={{ verticalAlign: "middle" }} /></>
        ) : "Siguiente"}
      </button>

      <div className={styles.navDots}>
        {Array.from({ length: hook.totalSteps }).map((_, i) => (
          <div key={i} className={`${styles.navDot} ${i === hook.step ? styles.navDotActive : ""}`} />
        ))}
      </div>

    </div>
  );
}