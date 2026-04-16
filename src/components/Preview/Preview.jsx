import { useRef } from "react";
import html2pdf from "html2pdf.js";
import styles from "./Preview.module.css";
import { ExpBlock } from "../reusable/ExpBlock";
import { getInitials, hexToRgb } from "../../helpers/utils";
function SecHead({ children }) {
  return (
    <div className={styles.secHead}>
      <span className={styles.secLabel}>{children}</span>
      <div className={styles.secLine} />
    </div>
  );
}
export default function Preview({ formData, accent }) {
  const {
    name = "",
    jobTitle = "",
    email = "",
    phone = "",
    city = "",
    website = "",
    summary = "",
    exp1role = "",
    exp1company = "",
    exp1period = "",
    exp1desc = "",
    exp2role = "",
    exp2company = "",
    exp2period = "",
    exp2desc = "",
    eduDegree = "",
    eduSchool = "",
    eduYear = "",
    skills = "",
    langs = "",
  } = formData;
  const ref = useRef();
  const handleDownload = () => {
    html2pdf()
      .set({
        margin: 0,
        filename: "cv.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 3 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(ref.current)
      .save();
  };

  const nameParts = name.trim().split(/\s+/);
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ");
  const contacts = [email, phone, city, website].filter(Boolean);
  const skillList = skills
    ? skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const langList = langs
    ? langs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const hasExp1 = exp1role || exp1company;
  const hasExp2 = exp2role || exp2company;

  return (
    <div className={styles.previewArea}>
      <div
        ref={ref}
        className={styles.sheet}
        style={{ "--accent": accent, "--accent-rgb": hexToRgb(accent) }}
      >
        {/* LEFT */}
        <aside className={styles.left}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatar} style={{ background: accent }}>
              <span className={styles.initials}>{getInitials(name)}</span>
            </div>
            <div className={styles.sidebarName}>
              <div className={styles.sFirst}>{firstName}</div>
              {lastName && <div className={styles.sLast}>{lastName}</div>}
              {jobTitle && (
                <div className={styles.sRole} style={{ color: accent }}>
                  {jobTitle}
                </div>
              )}
            </div>
          </div>

          {contacts.length > 0 && (
            <div className={styles.lblock}>
              <div className={styles.lblockTitle} style={{ color: accent }}>
                Əlaqə
              </div>
              {contacts.map((c, i) => (
                <div key={i} className={styles.contactRow}>
                  <div
                    className={styles.contactDot}
                    style={{ background: accent }}
                  />
                  <span className={styles.contactText}>{c}</span>
                </div>
              ))}
            </div>
          )}

          {skillList.length > 0 && (
            <div className={styles.lblock}>
              <div className={styles.lblockTitle} style={{ color: accent }}>
                Bacarıqlar
              </div>
              {skillList.map((s, i) => (
                <div key={i} className={styles.skillItem}>
                  <div className={styles.skillName}>{s}</div>
                  <div className={styles.skillTrack}>
                    <div
                      className={styles.skillFill}
                      style={{
                        width: `${Math.max(48, 95 - i * 7)}%`,
                        background: accent,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {langList.length > 0 && (
            <div className={styles.lblock}>
              <div className={styles.lblockTitle} style={{ color: accent }}>
                Dillər
              </div>
              {langList.map((l, i) => {
                const [ln, lv] = l.split(/[–-]/).map((p) => p.trim());
                return (
                  <div key={i} className={styles.langRow}>
                    <span className={styles.langName}>{ln}</span>
                    {lv && <span className={styles.langLevel}>{lv}</span>}
                  </div>
                );
              })}
            </div>
          )}
        </aside>

        {/* RIGHT */}
        <main className={styles.right}>
          <header className={styles.rhead}>
            <div className={styles.accentBar} style={{ background: accent }} />

            <button
              className={styles.dlBtn}
              style={{ background: accent }}
              onClick={handleDownload}
            >
              PDF yüklə
            </button>
            <h1 className={styles.cvName}>
              {firstName || <span className={styles.ph}>Ad</span>}
              {lastName && <strong> {lastName}</strong>}
            </h1>
            <p className={styles.cvTitle}>
              {jobTitle || <span className={styles.ph}>Vəzifə / Peşə</span>}
            </p>
          </header>

          {summary && (
            <section className={styles.section}>
              <SecHead>Haqqımda</SecHead>
              <p className={styles.summary}>{summary}</p>
            </section>
          )}

          <section className={styles.section}>
            <SecHead>İş Təcrübəsi</SecHead>
            {hasExp1 ? (
              <ExpBlock
                role={exp1role}
                company={exp1company}
                period={exp1period}
                desc={exp1desc}
                accent={accent}
                showLine={hasExp2}
              />
            ) : (
              <p className={styles.ph} style={{ fontSize: 11 }}>
                Vəzifə adı, Şirkət
              </p>
            )}
            {hasExp2 && (
              <ExpBlock
                role={exp2role}
                company={exp2company}
                period={exp2period}
                desc={exp2desc}
                accent={accent}
                showLine={false}
              />
            )}
          </section>

          <section className={styles.section}>
            <SecHead>Təhsil</SecHead>
            <div className={styles.eduCard} style={{ borderLeftColor: accent }}>
              <div>
                <div
                  className={`${styles.eduDegree} ${!eduDegree ? styles.ph : ""}`}
                >
                  {eduDegree || "İxtisas / Dərəcə"}
                </div>
                {eduSchool && (
                  <div className={styles.eduSchool}>{eduSchool}</div>
                )}
              </div>
              {eduYear && <div className={styles.eduYear}>{eduYear}</div>}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}