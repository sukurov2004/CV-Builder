import { useState, useEffect } from "react";
import Form from "./components/Form/Form";
import Preview from "./components/Preview/Preview";
import { DEFAULT_DATA } from "./content/defaultData.js";
import styles from "./App.module.css";

export default function App() {
  const [formData, setFormData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cv-data")) || DEFAULT_DATA;
    } catch {
      return DEFAULT_DATA;
    }
  });

  const [accent, setAccent] = useState(
    () => localStorage.getItem("cv-color") || "#C8A96E",
  );

  useEffect(() => {
    localStorage.setItem("cv-data", JSON.stringify(formData));
  }, [formData]);
  
  useEffect(() => {
    localStorage.setItem("cv-color", accent);
  }, [accent]);

  return (
    <div className={styles.app}>
      <Form
        formData={formData}
        setFormData={setFormData}
        accent={accent}
        setAccent={setAccent}
      />
      <Preview formData={formData} accent={accent} />
    </div>
  );
}
