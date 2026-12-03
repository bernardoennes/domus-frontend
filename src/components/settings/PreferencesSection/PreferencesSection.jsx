import { Desktop, Moon, Sun } from '@phosphor-icons/react'
import { useTheme } from '../../../context/useTheme.js'
import { textSizeOptions } from '../../../context/textSizeOptions.js'
import Switch from '../../Switch/Switch.jsx'
import styles from './PreferencesSection.module.css'

const themeOptions = [
  { value: 'system', label: 'Automático', icon: Desktop },
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Escuro', icon: Moon },
]

export default function PreferencesSection() {
  const {
    themeMode,
    setThemeMode,
    highContrast,
    setHighContrast,
    textSize,
    setTextSize,
    reduceMotion,
    setReduceMotion,
  } = useTheme()
  const textSizeIndex = textSizeOptions.findIndex((option) => option.value === textSize)
  const selectedTextSize = textSizeOptions[textSizeIndex]

  return (
    <div className={styles.pageContent}>
      <header className={styles.pageHeading}>
        <h1>Preferências</h1>
      </header>

      <section className={styles.preferenceCard}>
        <fieldset className={styles.optionGroup}>
          <legend>Tema</legend>
          <p className={styles.groupDescription}>Escolha como o site deve aparecer.</p>
          <div className={styles.themeOptions}>
            {themeOptions.map((option) => {
              const Icon = option.icon

              return (
                <label className={styles.themeOption} key={option.value}>
                  <span className={`${styles.themePreview} ${styles[option.value]}`} aria-hidden="true">
                    <span className={styles.previewSidebar} />
                    <span className={styles.previewContent}><span /><span /></span>
                    <Icon className={styles.previewIcon} size={19} weight="bold" />
                  </span>
                  <span className={styles.themeOptionDetails}>
                    <span className={styles.themeCopy}>
                      <strong>{option.label}</strong>
                    </span>
                    <input
                      type="radio"
                      name="theme"
                      value={option.value}
                      checked={themeMode === option.value}
                      onChange={() => setThemeMode(option.value)}
                    />
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      </section>

      <section className={styles.preferenceCard}>
        <div className={styles.optionGroup}>
          <label className={styles.groupTitle} htmlFor="text-size">Tamanho do texto</label>
          <p className={styles.groupDescription} id="text-size-description">
            Ajuste o tamanho dos textos na interface.
          </p>
          <div className={styles.textSizeControl}>
            <div className={styles.textSizeHeading}>
              <span aria-hidden="true">Aa</span>
              <output htmlFor="text-size">{selectedTextSize.label} · {selectedTextSize.percentage}%</output>
              <span className={styles.largeSample} aria-hidden="true">Aa</span>
            </div>
            <input
              id="text-size"
              className={styles.textSizeSlider}
              type="range"
              min="0"
              max={textSizeOptions.length - 1}
              step="1"
              value={textSizeIndex}
              aria-describedby="text-size-description"
              aria-valuetext={`${selectedTextSize.label}, ${selectedTextSize.percentage}%`}
              onChange={(event) => setTextSize(textSizeOptions[Number(event.target.value)].value)}
            />
            <div className={styles.sliderTicks} aria-hidden="true">
              {textSizeOptions.map((option) => <span key={option.value} />)}
            </div>
            <div className={styles.sliderLabels} aria-hidden="true">
              <span>Menor</span>
              <span>Padrão</span>
              <span>Maior</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.preferenceCard}>
        <div className={styles.toggleOption}>
          <div>
            <h2>Alto contraste</h2>
            <p>Aumenta a distinção entre textos, fundos e elementos da interface.</p>
          </div>
          <Switch
            checked={highContrast}
            onChange={setHighContrast}
            label="Alto contraste"
          />
        </div>
      </section>

      <section className={styles.preferenceCard}>
        <div className={styles.toggleOption}>
          <div>
            <h2>Reduzir animações</h2>
            <p>Desativa movimentos e transições não essenciais.</p>
          </div>
          <Switch
            checked={reduceMotion}
            onChange={setReduceMotion}
            label="Reduzir animações"
          />
        </div>
      </section>
    </div>
  )
}
