import styles from "./Form.module.css";
import Field from "../reusable/Field/Field.jsx";
import { sections } from "./../../content/formCofig.js";
const PALETTES = [
  { color: "#C8A96E", label: "Qızılı" },
  { color: "#1C6B5A", label: "Zümrüd" },
  { color: "#8B4A6B", label: "Burqun" },
  { color: "#2D5A8E", label: "Gecə Mavisi" },
  { color: "#5A3E28", label: "Kəhrəba" },
  { color: "#3D3D3B", label: "Antrasit" },
];

function SectionTitle({ children }) {
  return <div className={styles.sectionTitle}>{children}</div>;
}

export default function Form({ formData, setFormData, accent, setAccent }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandName}>CV Builder</span>
        </div>
      </div>

      {/* Palette */}
      <div className={styles.paletteWrap}>
        <span className={styles.paletteLabel}>Rəng</span>
        <div className={styles.swatches}>
          {PALETTES.map(({ color, label }) => (
            <button
              key={color}
              title={label}
              className={`${styles.swatch} ${
                accent === color ? styles.swatchActive : ""
              }`}
              style={{ "--c": color }}
              onClick={() => setAccent(color)}
            >
              {accent === color && "✓"}
            </button>
          ))}
        </div>
      </div>

      {/*SECTIONS */}
      {sections.map((section, i) => (
        <div key={i}>
          {section.title && <SectionTitle>{section.title}</SectionTitle>}

          <div className={section.grid ? styles.grid2 : ""}>
            {section.fields.map((field) => (
              <Field
                key={field.name}
                {...field}
                value={formData[field.name]}
                onChange={handleChange}
              />
            ))}
          </div>
        </div>
      ))}

      <div className={styles.footer}>
        <p>Bütün dəyişikliklər real vaxtda əks olunur →</p>
      </div>
    </div>
  );
}
