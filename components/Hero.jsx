import Character from "./Character";
import styles from "./Hero.module.css";

const NAV = [
  ["About", "#who-i-am"],
  ["Skills", "#technical-skills"],
  ["Certifications", "#certifications"],
  ["Work", "#selected-work"],
];

export default function Hero({
  firstName,
  role,
  skills = [],
  building = [],
  githubUrl,
  openToWork,
}) {
  return (
    <section className={styles.hero}>
      <nav className={styles.nav} aria-label="Main">
        <span className={styles.logo}>{firstName}</span>
        {NAV.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <div className={styles.intro}>
        {openToWork && <span className={styles.badge}>Open to work</span>}
        <h1 className={styles.name}>
          Hi, I&rsquo;m <em>{firstName}</em>.
        </h1>
        <p className={styles.tagline}>
          <i>I automate the busywork,</i>
          <br />
          so your <strong>business</strong> can grow.
        </p>
        <p className={styles.role}>{role}</p>
        <div className={styles.actions}>
          <a href="#selected-work" className={styles.primary}>
            View projects <span aria-hidden="true">→</span>
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            GitHub ↗
          </a>
        </div>
      </div>

      <div className={styles.stage}>
        <Character
          className={styles.character}
          alt={`3D character of ${firstName} in glasses and a grey blazer, sitting behind a laptop`}
        />
        <div className={styles.laptop} aria-hidden="true">
          ZT
        </div>
      </div>

      <aside className={styles.aside}>
        <h2 className={styles.asideTitle}>Building right now</h2>
        <ul>
          {building.map(({ name, note, href }) => (
            <li key={name}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              ) : (
                <span>{name}</span>
              )}
              <small>{note}</small>
            </li>
          ))}
        </ul>
        <p className={styles.tools}>{skills.join(" · ")}</p>
        <p className={styles.hint} aria-hidden="true">
          <span className={styles.mouseHint}>Move your cursor to say hi</span>
          <span className={styles.touchHint}>Tap either side of me to say hi</span>
        </p>
      </aside>
    </section>
  );
}
